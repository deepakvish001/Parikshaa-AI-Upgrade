A food delivery app works in `n` zones joined by `m` two-way roads. Road `j` joins zones `u` and `v` and is `len` kilometres long.

An electric bike has a **range**: the longest single road it can ride. A road of length `len` can be ridden, any number of times, if the range is at least `len`. Zone `i` holds one spare battery pack. The first time the rider is in zone `i`, he takes the pack and his range grows by `b[i]` for good. This includes the zone where he starts. He may wander over any roads, in any order, before he reaches his goal.

For each of `q` orders, the rider starts in zone `s` with a fresh bike and no packs, and the food must reach zone `t`. **Find the smallest starting range (a whole number, at least 0) with which he can reach `t`.** Print `-1` if no range is enough. Orders do not affect each other.

Write the function `minRanges(n, b, roads, queries)` (in Python and C: `min_ranges`) that returns one number for each order.
