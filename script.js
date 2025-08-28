const accordionButtons = document.querySelectorAll(".accordion-button");
 
accordionButtons.forEach((btn) => {
  const iconWrapper = btn.querySelector(".icon-wrapper");
  const iconImg = btn.querySelector("img.icon");
 
  btn.addEventListener("click", () => {
    accordionButtons.forEach((b) => b.classList.remove("expanded"));
    accordionButtons.forEach((b) => {
      const iw = b.querySelector(".icon-wrapper");
      const img = b.querySelector("img.icon");
      if (b.classList.contains("collapsed")) {
        iw.classList.remove("rotate");
        img.src = "./assets/plus.svg";
        img.alt = "Plus";
      }
    });
 
    setTimeout(() => {
      if (!btn.classList.contains("collapsed")) {
        btn.classList.add("expanded");
        iconWrapper.classList.add("rotate");
        iconImg.src = "./assets/close.svg";
        iconImg.alt = "Close";
      } else {
        iconWrapper.classList.remove("rotate");
        iconImg.src = "./assets/plus.svg";
        iconImg.alt = "Plus";
      }
    }, 10);
  });
});
 
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navbarCollapse = document.getElementById("navbarNav");
  const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
    toggle: false,
  });
 
  document
    .querySelectorAll(
      ".btnnav-check, .enquire-btn, .contact-btn, .navbar-brand, .footer-link"
    )
    .forEach((link) => {
      link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId.startsWith("#")) {
          e.preventDefault();
 
          if (targetId === "#") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            const target = document.querySelector(targetId);
            if (target) {
              const yOffset = navbar.offsetHeight;
              const y =
                target.getBoundingClientRect().top + window.scrollY - yOffset;
              window.scrollTo({ top: y, behavior: "smooth" });
            }
          }
        }
 
        if (navbarCollapse.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
});