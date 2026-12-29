For each order, find the smallest starting range with which the rider can reach the target.

- `n` zones are joined by `m` two-way roads. Road `j` joins `u` and `v` and is `len` kilometres long.
- A road can be ridden, any number of times, if the bike's **range** is at least `len`.
- Zone `i` holds one battery pack. The first time the rider is in zone `i` (the starting zone too), the range grows by `b[i]` for good.
- The rider may wander over any roads, in any order.

For each of `q` orders, the rider starts in zone `s` with a fresh bike and must reach zone `t`. **Find the smallest starting range (a whole number, at least 0) that works**, or `-1` if none does. Orders do not affect each other.

Write the function `minRanges(n, b, roads, queries)` (in Python and C: `min_ranges`) that returns one number for each order.
