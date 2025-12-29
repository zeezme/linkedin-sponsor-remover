// ==UserScript==
// @name         LinkedIn Remove Promoted Jobs (Aggressive Mode)
// @namespace    https://example.com
// @version      3.0
// @description  Hide promoted jobs on LinkedIn Jobs
// @match        https://www.linkedin.com/jobs/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const jobItemSelector = 'li.jobs-search-results__list-item, li.jobs-search-results-list__list-item, li';

    const keywords = [
        'promoted',
        'promocionado',
        'patrocinado',
        'promoveret',
        'post sponsorisé'
    ];

    function hidePromotedJobs() {
        const items = document.querySelectorAll(jobItemSelector);
        for (const item of items) {

            if (item.style.display === 'none') continue;

            const text = item.innerText.toLowerCase();

            if (keywords.some(k => text.includes(k))) {
                item.style.display = 'none';
                console.debug("Hid promoted job:", item);
            }
        }
    }

    const observer = new MutationObserver(hidePromotedJobs);
    observer.observe(document.body, { childList: true, subtree: true });

    hidePromotedJobs();
})();
