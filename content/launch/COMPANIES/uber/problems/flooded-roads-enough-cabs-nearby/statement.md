A city has `n` junctions and `m` two-way roads. Right now `drivers[i]` cabs are waiting at junction `i`. Heavy rain has started, and `d` of the roads will flood, one after another, in a known order. A flooded road stays closed. The other roads never close. Cabs do not move while you plan.

A rider at junction `u` can be served by all cabs at junctions that `u` can reach using open roads (junction `u` itself counts).

**For every question `(u, k)`, find the largest number `t` from `0` to `d` such that after the first `t` floods the rider at `u` can still be served by at least `k` cabs.** If even before any flood there are fewer than `k`, the answer is `-1`.

Questions are independent of each other. Write the function `lastSafe` (in Python and C: `last_safe`) that returns one answer per question.
