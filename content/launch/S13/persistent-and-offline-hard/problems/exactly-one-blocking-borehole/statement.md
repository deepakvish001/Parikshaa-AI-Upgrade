**Count the pairs `(i, j)` with `i < j` and `d[i] < d[j]` that have exactly one borehole in the way.** `n` boreholes are numbered `1` to `n` from west to east. Borehole `i` is `d[i]` metres deep, and all depths differ.

A borehole `k` is **in the way** of `(i, j)` if it lies between them on the road and in depth: `i < k < j` and `d[i] < d[k] < d[j]`.

Pairs with no borehole in the way, or two or more, do not count.

Write `countPairs(d)` (in Python and C: `count_pairs`) that returns this number.
