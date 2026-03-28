let isMenuOpen = false;
let activeLink = null;

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-link");
const notification = document.getElementById("notification");
const container = document.querySelector(".container");

hamburger.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
        navLinks.classList.add("show");
    } else {
        navLinks.classList.remove("show");
    }
});

links.forEach(link => {
    link.addEventListener("click", (event) => {

        event.preventDefault();
        console.log("Link clicked");

        if (activeLink) {
            activeLink.classList.remove("active");
        }

        link.classList.add("active");
        activeLink = link;

        notification.textContent = "Loading page...";

        setTimeout(() => {
            notification.textContent = "Page Loaded!";
        }, 2000);

        if (isMenuOpen) {
            navLinks.classList.remove("show");
            isMenuOpen = false;
        }
    });
});

container.addEventListener("click", () => {
    console.log("Container clicked (event bubbling)");
});