/* ==========================================
   WEBSITE: জীবনের শেষ বিকেল
   AUTHOR: কবি মোহাম্মদ কামরুজ্জামান
   FILE: script.js
   VERSION: 1.0
========================================== */

document.addEventListener("DOMContentLoaded", function () {

  "use strict";

  // ১. মসৃণ নেভিগেশন
  const navigation = document.querySelector("#jibon-navigation");

  if (navigation) {
    const links = navigation.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

          history.replaceState(null, "", targetId);
        }
      });
    });
  }

  // ২. ক্যাটাগরি লিংক
  const categories = document.querySelectorAll(
    ".jibon-category a[href^='#']"
  );

  categories.forEach(function (link) {
    link.addEventListener("click", function (event) {

      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // ৩. পেজের স্ক্রল অবস্থান অনুযায়ী নেভিগেশন
  const sections = document.querySelectorAll(
    "#jibon-home section[id]"
  );

  function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop <= 150) {
        currentSection = section.id;
      }
    });

    if (navigation) {
      navigation.querySelectorAll("a[href^='#']").forEach(
        function (link) {

          link.classList.toggle(
            "jibon-active",
            link.getAttribute("href") === "#" + currentSection
          );

        }
      );
    }
  }

  window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
  });

  updateActiveNavigation();

  // ৪. ওয়েবসাইট চালু হওয়ার বার্তা
  console.log("জীবনের শেষ বিকেল ওয়েবসাইট সফলভাবে চালু হয়েছে।");

});