A city has `n` junctions and `m` two-way roads; junction `i` has `drivers[i]` waiting cabs. `d` of the roads will flood one after another, in a known order, and stay closed. The other roads never close, and cabs do not move.

A rider at `u` can be served by all cabs at junctions reachable from `u` on open roads (including `u` itself).

**For every question `(u, k)`, find the largest number `t` from `0` to `d` such that after the first `t` floods the rider at `u` can still be served by at least `k` cabs.** If even before any flood there are fewer than `k`, the answer is `-1`.

Questions are independent. Write the function `lastSafe` (in Python and C: `last_safe`) that returns one answer per question.
