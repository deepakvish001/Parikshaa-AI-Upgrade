There are `n` islands joined by `n - 1` bridges, so that there is exactly one way from any island to any other. Each island has one school. Island `i` (for `i ≥ 2`) has a bridge of length `w` to an island `p` with a smaller number.

The education office wants to make exactly `m` **pen-friend pairs** of schools. A school can be in at most one pair. Every week, for each pair, a postman walks from one school of the pair to the other along the bridges.

**Choose the pairs so that the total length walked for all `m` pairs is as small as possible, and find that total.**

Write the function `leastWalk(n, m, par, w)` (in Python and C: `least_walk`) that returns it.
