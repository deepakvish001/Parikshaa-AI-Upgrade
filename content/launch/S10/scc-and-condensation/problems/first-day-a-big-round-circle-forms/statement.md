Find the first day after which some group of at least `k` villages can all reach each other.

There are `n` villages and `m` **one-way** tracks. On day `i`, track number `i` opens: it leads from village `u` to village `v`. An open track stays open.

A **circle** is a set of villages in which you can walk from any village of the set to any other, using open tracks only. The walk may pass through any village on the way.

**Return the first day after which there is a circle with at least `k` villages,** or `-1` if this never happens.

Write the function `firstDay(n, k, edges)` (in Python and C: `first_day`).
