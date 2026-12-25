Along a straight road over a coal mine there are `n` boreholes, numbered `1` to `n` from west to east. Borehole `i` is `d[i]` metres deep, and no two boreholes have the same depth.

A pump can lead water from borehole `i` to borehole `j` only eastwards and only downwards: `i < j` and `d[i] < d[j]`.

A borehole `k` is **in the way** of the pair `(i, j)` if it lies between them on the road and its depth lies between their depths: `i < k < j` and `d[i] < d[k] < d[j]`. The water would run into it first.

The engineers want pipes with a single stop. So they look for the pairs `(i, j)` with `i < j` and `d[i] < d[j]` that have **exactly one** borehole in the way. Pairs with no borehole in the way do not count, and pairs with two or more do not count either.

**Count these pairs.**

Write the function `countPairs(d)` (in Python and C: `count_pairs`) that returns this number.
