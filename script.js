// Fordítási adatbázis
const translations = {
    hu: {
        nav_home: "Kezdőlap",
        nav_tracks: "Tesztpályák",
        nav_services: "Szolgáltatások",
        nav_news: "Hírek",
        nav_about: "Rólunk",
        nav_contact: "Kapcsolat",
        hero_title: "A Jövő Mobilitásának <br> <span class='highlight'>Tesztkörnyezete</span>",
        hero_desc: "Autonóm járművek, elektromobilitás és smart city megoldások egy helyen.",
        btn_explore: "Pályák felfedezése",
        btn_book: "Időpontfoglalás",
        section_modules_title: "Innovatív Modulok",
        section_modules_desc: "Tesztelje járműveit a legmodernebb körülmények között.",
        card_smart_title: "Smart City Zóna",
        card_smart_desc: "Valós városi környezet szimulációja 5G hálózattal.",
        card_dynamic_title: "Dinamikai Felület",
        card_dynamic_desc: "300 méter átmérőjű aszfaltfelület extrém manőverekre.",
        card_handling_title: "Handling Pálya",
        card_handling_desc: "Változatos kanyarkombinációk futómű hangolásához.",
        btn_details: "Részletek",
        // Hírek szekció
        news_title: "Hírek & Újdonságok",
        news_subtitle: "A legfrissebb események a ZalaZONE életéből.",
        btn_more: "Bővebben",
        btn_all_news: "Összes hír",
        news1_title: "Új 5G hálózati tesztek",
        news1_desc: "Sikeresen lezajlottak a legújabb V2X kommunikációs tesztek a Smart City zónában.",
        news2_title: "Formula Student Látogatás",
        news2_desc: "Egyetemi csapatok tesztelték versenyautóikat a dinamikai felületen.",
        news3_title: "Konferencia Központ",
        news3_desc: "Nemzetközi járműipari konferenciának adott otthont a ZalaZONE.",
        news4_title: "Önvezető Kamionok",
        news4_desc: "Logisztikai innovációk tesztelése valós körülmények között.",
        news5_title: "Partneri Találkozó",
        news5_desc: "Új stratégiai megállapodások születtek a régió fejlesztéséért.",
        // Stat & Footer
        stat_hectare: "Hektár Terület",
        stat_modules: "Pályamodul",
        stat_coverage: "Lefedettség",
        footer_rights: "Minden jog fenntartva."
    },
    en: {
        nav_home: "Home",
        nav_tracks: "Test Tracks",
        nav_services: "Services",
        nav_news: "News",
        nav_about: "About Us",
        nav_contact: "Contact",
        hero_title: "Proving Ground for <br> <span class='highlight'>Future Mobility</span>",
        hero_desc: "Autonomous vehicles, electromobility, and smart city solutions in one place.",
        btn_explore: "Explore Tracks",
        btn_book: "Book Appointment",
        section_modules_title: "Innovative Modules",
        section_modules_desc: "Test your vehicles under state-of-the-art conditions.",
        card_smart_title: "Smart City Zone",
        card_smart_desc: "Real city environment simulation with 5G network.",
        card_dynamic_title: "Dynamic Platform",
        card_dynamic_desc: "300m diameter asphalt surface for testing extreme maneuvers.",
        card_handling_title: "Handling Course",
        card_handling_desc: "Various corner combinations for chassis tuning.",
        btn_details: "Details",
        // News Section
        news_title: "News & Updates",
        news_subtitle: "Latest events from ZalaZONE.",
        btn_more: "Read More",
        btn_all_news: "All News",
        news1_title: "New 5G Network Tests",
        news1_desc: "Successful V2X communication tests conducted in the Smart City zone.",
        news2_title: "Formula Student Visit",
        news2_desc: "University teams tested their race cars on the dynamic platform.",
        news3_title: "Conference Center",
        news3_desc: "ZalaZONE hosted an international automotive industry conference.",
        news4_title: "Autonomous Trucks",
        news4_desc: "Testing logistics innovations in real-world conditions.",
        news5_title: "Partner Meeting",
        news5_desc: "New strategic agreements signed for regional development.",
        // Stat & Footer
        stat_hectare: "Hectares Area",
        stat_modules: "Track Modules",
        stat_coverage: "Coverage",
        footer_rights: "All rights reserved."
    },
    de: {
        nav_home: "Startseite",
        nav_tracks: "Teststrecken",
        nav_services: "Dienstleistungen",
        nav_news: "Nachrichten",
        nav_about: "Über Uns",
        nav_contact: "Kontakt",
        hero_title: "Testumgebung für <br> <span class='highlight'>Mobilität der Zukunft</span>",
        hero_desc: "Autonome Fahrzeuge, Elektromobilität und Smart-City-Lösungen an einem Ort.",
        btn_explore: "Strecken entdecken",
        btn_book: "Termin buchen",
        section_modules_title: "Innovative Module",
        section_modules_desc: "Testen Sie Ihre Fahrzeuge unter modernsten Bedingungen.",
        card_smart_title: "Smart City Zone",
        card_smart_desc: "Reale Stadtumgebungssimulation mit 5G-Netzwerk.",
        card_dynamic_title: "Dynamikfläche",
        card_dynamic_desc: "300m Durchmesser Asphaltfläche für extreme Manöver.",
        card_handling_title: "Handlingkurs",
        card_handling_desc: "Vielfältige Kurvenkombinationen zur Fahrwerksabstimmung.",
        btn_details: "Einzelheiten",
        // News Section
        news_title: "Nachrichten & Updates",
        news_subtitle: "Die neuesten Ereignisse von ZalaZONE.",
        btn_more: "Mehr dazu",
        btn_all_news: "Alle Nachrichten",
        news1_title: "Neue 5G-Netztests",
        news1_desc: "Erfolgreiche V2X-Kommunikationstests in der Smart City Zone durchgeführt.",
        news2_title: "Formula Student Besuch",
        news2_desc: "Universitätsteams testeten ihre Rennwagen auf der Dynamikfläche.",
        news3_title: "Konferenzzentrum",
        news3_desc: "ZalaZONE war Gastgeber einer internationalen Automobilkonferenz.",
        news4_title: "Autonome LKW",
        news4_desc: "Test von Logistikinnovationen unter realen Bedingungen.",
        news5_title: "Partnertreffen",
        news5_desc: "Neue strategische Vereinbarungen zur Regionalentwicklung unterzeichnet.",
        // Stat & Footer
        stat_hectare: "Hektar Fläche",
        stat_modules: "Streckenmodule",
        stat_coverage: "Abdeckung",
        footer_rights: "Alle Rechte vorbehalten."
    }
};

function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-lang-key]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[lang] && translations[lang][key]) {
            if (translations[lang][key].includes('<')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.innerText = translations[lang][key];
            }
        }
    });

    const currentLangText = document.getElementById('currentLangText');
    if(currentLangText) {
        currentLangText.innerText = lang.toUpperCase();
    }

    // Mobil menü zárás logika
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    // Gombok a navigációban, hogy kattintásra bezáródjon
    const navItems = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Menü bezárása kattintáskor (mobilon)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
});