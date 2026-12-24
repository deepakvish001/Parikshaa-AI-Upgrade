A painter must turn the old signboard `a` of a market shop into `b`. In a **plan**, every letter of `a` is kept, repainted into one letter of `b`, or scraped off. Every letter of `b` comes from a letter of `a` or is painted fresh. Matched letters keep their order.

Keeping a letter is free, and only a letter that is already right can be kept. Each repaint, scrape and fresh letter costs 1.

**Find the least cost, and how many different plans have that cost.** Two plans differ if some letter of `a` is matched with a different letter of `b`, or is matched in one plan and scraped in the other. Print the count modulo `1000000007`.

Write the function `repairPlans(a, b)` (in Python and C: `repair_plans`) that returns the cost and the count.
