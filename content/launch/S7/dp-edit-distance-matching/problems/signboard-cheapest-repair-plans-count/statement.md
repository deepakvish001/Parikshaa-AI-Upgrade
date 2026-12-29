Turn the signboard `a` into `b` at the least cost, and count the plans with that cost.

- In a **plan**, every letter of `a` is kept, repainted into one letter of `b`, or scraped off.
- Every letter of `b` comes from a letter of `a` or is painted fresh.
- Matched letters keep their order.
- Keeping is free, and only a letter that is already right can be kept. Each repaint, scrape and fresh letter costs 1.
- Two plans differ if some letter of `a` is matched with a different letter of `b`, or is matched in one plan and scraped in the other.

**Return the least cost and the number of plans with it, modulo `1000000007`.**

Write the function `repairPlans(a, b)` (in Python and C: `repair_plans`) that returns the cost and the count.
