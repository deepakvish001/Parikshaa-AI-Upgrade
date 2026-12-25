An aircraft in the hangar needs `n` checks. One engineer does them one at a time, without breaks, in any order she likes. Check `i` takes `d[i]` minutes.

The aircraft has `m` access panels. Panel `j` must be open for a given set of checks. It is opened just before the **first** of these checks starts and closed right after the **last** of them ends. In between it **stays open**, also during checks that do not need it. Every minute a panel is open costs `weight[j]` units of dust and moisture risk. Opening and closing take no time.

**Choose the order of the checks so that the total cost over all panels is as small as possible, and give that cost.**

Write the function `openCost(d, weight, checks)` (in Python and C: `open_cost`), where `checks[j]` lists the checks that need panel `j`, numbered from `1`.
