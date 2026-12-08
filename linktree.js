
/* ==========================================
   OZYMANDIAS
   FRENCH ROYAL INTERACTIVE EXPERIENCE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. AUTOMATIC YEAR
    // ======================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ======================================
    // 2. INJECT ANIMATION STYLES
    // ======================================

    const style = document.createElement("style");

    style.textContent = `

        /* GLOBAL */

        .royal-hidden {
            opacity: 0;
            transform: translateY(22px);
        }

        .royal-reveal {
            opacity: 1;
            transform: translateY(0);
            transition:
                opacity 0.9s ease,
                transform 0.9s cubic-bezier(.2,.7,.2,1);
        }


        /* LOADING SCREEN */

        #royal-loader {
            position: fixed;
            inset: 0;
            z-index: 10000;

            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 22px;

            background:
                radial-gradient(ellipse at center, #43271f, #160b0e 75%);

            transition:
                opacity 0.8s ease,
                visibility 0.8s ease;
        }

        #royal-loader.loader-finished {
            opacity: 0;
            visibility: hidden;
        }

        .loader-ornament {
            color: #d7b574;
            font-family: serif;
            font-size: 42px;
            animation: royal-spin 5s linear infinite;
        }

        .loader-title {
            color: #ead5a0;
            font-family: 'Cinzel', serif;
            font-size: 19px;
            letter-spacing: 7px;
        }

        .loader-line {
            width: 145px;
            height: 1px;
            overflow: hidden;
            background: rgba(218,184,113,.2);
        }

        .loader-progress {
            width: 100%;
            height: 100%;
            background: #d7b574;
            transform: translateX(-100%);
            animation: loader-progress 1.4s ease forwards;
        }

        @keyframes loader-progress {
            to { transform: translateX(0); }
        }

        @keyframes royal-spin {
            to { transform: rotate(360deg); }
        }


        /* HOVER INTERACTION */

        .link-card {
            transition:
                transform .35s ease,
                box-shadow .35s ease,
                border-color .35s ease,
                background .35s ease;
        }

        .link-card:hover {
            transform: translateY(-5px) scale(1.015);
            box-shadow:
                0 10px 30px rgba(0,0,0,.35),
                0 0 18px rgba(218,184,113,.18);
        }


        /* CLICK ANIMATION */

        .link-card.royal-clicked {
            transform: scale(.96);
            filter: brightness(1.35);
        }


        /* CUSTOM NOTIFICATION */

        #royal-notification {
            position: fixed;
            left: 50%;
            bottom: 35px;
            z-index: 10001;

            transform: translate(-50%, 20px);
            opacity: 0;
            visibility: hidden;

            padding: 13px 24px;
            min-width: 190px;

            color: #ead5a0;
            background: linear-gradient(135deg,#38221d,#1b1012);

            border: 1px solid #b99454;
            box-shadow: 0 8px 25px rgba(0,0,0,.45);

            font-family: 'Cinzel', serif;
            font-size: 11px;
            letter-spacing: 2px;
            text-align: center;

            transition: .35s ease;
        }

        #royal-notification.show {
            opacity: 1;
            visibility: visible;
            transform: translate(-50%, 0);
        }


        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: .01ms !important;
                transition-duration: .01ms !important;
                scroll-behavior: auto !important;
            }
        }

    `;

    document.head.appendChild(style);


    // ======================================
    // 3. LOADING ANIMATION
    // ======================================

    const loader = document.createElement("div");

    loader.id = "royal-loader";

    loader.innerHTML = `
        <div class="loader-ornament">❦</div>
        <div class="loader-title">OZYMANDIAS</div>
        <div class="loader-line">
            <div class="loader-progress"></div>
        </div>
    `;

    document.body.appendChild(loader);

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("loader-finished");

            setTimeout(() => {
                loader.remove();
            }, 900);

        }, 450);
    });


    // ======================================
    // 4. ENTRANCE ANIMATION
    // ======================================

    const entranceElements = [
        document.querySelector(".profile-frame"),
        document.querySelector("h1"),
        document.querySelector(".subtitle"),
        document.querySelector(".section-heading"),
        ...document.querySelectorAll(".link-card"),
        document.querySelector("footer")
    ].filter(Boolean);

    entranceElements.forEach((element, index) => {

        element.classList.add("royal-hidden");

        setTimeout(() => {
            element.classList.remove("royal-hidden");
            element.classList.add("royal-reveal");
        }, 250 + index * 160);

    });


    // ======================================
    // 5. CUSTOM NOTIFICATION
    // ======================================

    const notification = document.createElement("div");

    notification.id = "royal-notification";

    document.body.appendChild(notification);

    let notificationTimer;

    function showNotification(message) {

        notification.textContent = message;

        notification.classList.add("show");

        clearTimeout(notificationTimer);

        notificationTimer = setTimeout(() => {
            notification.classList.remove("show");
        }, 2200);

    }


    // ======================================
    // 6. LINK CLICK INTERACTION
    // ======================================

    document.querySelectorAll(".link-card").forEach(link => {

        link.addEventListener("click", () => {

            link.classList.add("royal-clicked");

            setTimeout(() => {
                link.classList.remove("royal-clicked");
            }, 300);

            // Notifikasi terlihat saat tautan
            // dibuka di tab baru.

            if (link.target === "_blank") {

                const linkName =
                    link.textContent.trim() || "Link";

                showNotification("Opening " + linkName);

            }

        });

    });


    // ======================================
    // 7. WELCOME NOTIFICATION
    // ======================================

    setTimeout(() => {
        showNotification("WELCOME TO OZYMANDIAS");
    }, 1800);


});
