A village canal system has `n` gates and `m` canals. Canal `u v w` carries water from gate `u` to gate `v`, only that way. It is **leaky** if `w = 1` and sound if `w = 0`. Water never comes back to a gate it has left, so there are no circles.

The water starts at gate `1` and must reach gate `n`. A route is a chain of canals from gate `1` to gate `n`. The officer accepts a route only if it uses **at most one** leaky canal. Other gates may have no incoming canals, and water simply never comes to them.

**Count the accepted routes, modulo `1000000007`.**

Write the function `countRoutes(n, canals)` (in Python and C: `count_routes`).
