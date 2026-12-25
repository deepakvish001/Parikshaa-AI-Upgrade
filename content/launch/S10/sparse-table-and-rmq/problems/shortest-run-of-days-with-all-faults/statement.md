A meter testing lab keeps one number for each of `n` days. Bit `b` of `a[i]` is `1` if fault type `b` was seen on day `i`. The lab wants to study a fixed set of fault types, given as the bits of the number `x`.

A run of days next to each other is **complete** if every fault type of `x` was seen on at least one of its days. Other fault types may also appear in it.

**For each period `l..r`, find the number of days in the shortest complete run that lies inside it.** Print `-1` if there is none.

Write the function `shortestRun(a, x, queries)` (in Python and C: `shortest_run`) that returns one answer per query, in order.
