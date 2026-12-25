`n` islands are linked by `m` ferry routes. A route joins two islands, works in both directions, takes `w` minutes and belongs to a company `c`.

Meera starts on island `1`. Her coupon has one rule: **she may never ride two routes of the same company one right after the other.** Using the same company again later is fine. She may visit an island or ride a route many times. Waiting and changing ferries take no time.

**For each island `2, 3, …, n`, find the least number of minutes to get there**, or `-1` if it cannot be done.

Write the function `quickest(n, routes)` that returns these `n - 1` numbers. Each route is `u, v, c, w`.
