Count the different routes a patrol car can drive from minute `0` to minute `T`.

- There are `n` junctions and `m` **one-way** roads. A road may go back to its own junction.
- The car starts at junction `1` at minute `0`. **Every** minute it drives exactly one road from its junction, arriving a minute later.
- There are `k` pairs `t x`: at minute `t` junction `x` is dark and the car must **not** be there. At other minutes `x` is usable.

A route is the sequence of junctions in minutes `0, 1, ..., T`; it may end anywhere. **Count the routes modulo `10^9 + 7`.**

Write the function `countRoutes(n, roads, dark, T)` (in Python and C: `count_routes`) that returns it.
