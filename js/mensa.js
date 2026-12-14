/**
 * Select a tab: show its menu, hide the other menus, update the ARIA states
 * and move the keyboard focus to the tab
 * @param {object} newTab - The tab to select
 */
function selectTab(newTab) {
    var tabs = document.querySelectorAll('#mensa-days [role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
        var tab = tabs[i];
        var menu = document.getElementById(tab.getAttribute('aria-controls'));
        if (tab === newTab) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            tab.removeAttribute('tabindex');
            menu.classList.add('active');
        } else {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
            tab.setAttribute('tabindex', '-1');
            menu.classList.remove('active');
        }
    }

    newTab.focus();
}

/**
 * Select the clicked tab
 * @param {object} event - The DOM event
 */
function onTabClick(event) {
    event.preventDefault();
    selectTab(event.currentTarget);
}

/**
 * Move between the tabs with the arrow keys, Home and End
 * @param {object} event - The DOM event
 */
function onTabKeydown(event) {
    var tabs = document.querySelectorAll('#mensa-days [role="tab"]');
    var index = Array.prototype.indexOf.call(tabs, event.currentTarget);
    var newIndex;

    switch (event.key) {
        case 'ArrowLeft':
            newIndex = (index - 1 + tabs.length) % tabs.length;
            break;
        case 'ArrowRight':
            newIndex = (index + 1) % tabs.length;
            break;
        case 'Home':
            newIndex = 0;
            break;
        case 'End':
            newIndex = tabs.length - 1;
            break;
        case ' ':
        case 'Enter':
            newIndex = index;
            break;
        default:
            return;
    }

    event.preventDefault();
    selectTab(tabs[newIndex]);
}

document.addEventListener('DOMContentLoaded', function() {
    var tabs = document.querySelectorAll('#mensa-days [role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', onTabClick, false);
        tabs[i].addEventListener('keydown', onTabKeydown, false);
    }
}, false);
