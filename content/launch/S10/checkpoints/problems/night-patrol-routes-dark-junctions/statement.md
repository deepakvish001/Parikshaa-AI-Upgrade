At night a patrol car goes round the service roads of the airfield. There are `n` junctions and `m` **one-way** roads. A road may lead from a junction back to itself.

The car starts at junction `1` at minute `0`. **Every** minute it drives along exactly one road that leaves its junction, and arrives one minute later. It never waits.

The lights of some junctions are switched off for single minutes. You get `k` pairs `t x`: at minute `t` junction `x` is dark, and the car must **not** be at `x` at that minute. At every other minute `x` may be used.

**Count the different routes the car can drive from minute `0` to minute `T`.** A route is the sequence of junctions the car is at in minutes `0, 1, ..., T`; it may end at any junction. Give the count modulo `10^9 + 7`.

Write the function `countRoutes(n, roads, dark, T)` (in Python and C: `count_routes`) that returns it.
