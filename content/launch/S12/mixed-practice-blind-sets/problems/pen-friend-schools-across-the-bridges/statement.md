**Choose exactly `m` pairs of schools so that the total length walked for all pairs is as small as possible, and find that total.**

- There are `n` islands joined by `n - 1` bridges, with exactly one way from any island to any other. Each island has one school.
- Island `i` (for `i ≥ 2`) has a bridge of length `w` to an island `p` with a smaller number.
- A school can be in at most one pair.
- For each pair, a postman walks from one school of the pair to the other along the bridges.

Write the function `leastWalk(n, m, par, w)` (in Python and C: `least_walk`) that returns it.
