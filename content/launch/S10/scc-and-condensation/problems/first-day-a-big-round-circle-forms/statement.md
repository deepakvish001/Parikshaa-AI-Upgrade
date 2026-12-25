After the winter, the `m` **one-way** foot tracks between `n` mountain villages open one by one. On day `i`, track number `i` opens: it leads from village `u` to village `v`. An open track stays open.

A **circle** is a set of villages in which a porter can walk from any village of the set to any other, using open tracks only. The walk may pass through any village on the way.

**Find the first day after which there is a circle with at least `k` villages.** If this never happens, the answer is `-1`.

Write the function `firstDay(n, k, edges)` (in Python and C: `first_day`) that returns the day.
