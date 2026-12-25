A hospital screen shows token numbers one by one. The first is `a`, the second is `b`, and every next one is the sum of the two before it, reduced modulo `m` (the remainder after division by `m`):

`x1 = a`, `x2 = b`, `x(i) = (x(i-1) + x(i-2)) mod m`.

**For each query `L R t`, count the positions `i` with `L ≤ i ≤ R` whose token is `t`.**

Write the function `countShows(m, a, b, queries)` (in Python and C: `count_shows`) that returns the counts in the order of the queries.
