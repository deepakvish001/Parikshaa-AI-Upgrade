**For each island `2, 3, …, n`, find the least number of minutes to get there from island `1`**, or `-1` if it cannot be done.

- `n` islands are linked by `m` routes. A route joins two islands, works in both directions, takes `w` minutes and belongs to a company `c`.
- **You may never ride two routes of the same company one right after the other.** Using the same company again later is fine.
- You may visit an island or ride a route many times.
- Waiting and changing ferries take no time.

Write the function `quickest(n, routes)` that returns these `n - 1` numbers. Each route is `u, v, c, w`.
