There are `m` bands and `n` satellites. Band `b` (numbered `0` to `m - 1`) is worth `w_b` points. Satellite `i` receives a set of bands given as a number `a_i`: bit `b` of `a_i` is `1` if it receives band `b`.

A **pair** of two different satellites covers every band at least one of them receives. Its score is the total worth of the covered bands.

**For every satellite `i`, find the best score of a pair that contains `i`, and count the other satellites `j` that reach this score with `i`.** Satellites with equal sets are still different.

Write the function `partners(m, w, a)` that returns these two numbers for every satellite.
