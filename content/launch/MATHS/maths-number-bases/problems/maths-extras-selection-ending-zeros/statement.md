A film director must pick `r` extras out of `n` people for a crowd scene. The order of picking does not matter. The number of different picks is `C(n, r) = n! / (r! · (n - r)!)`, where `n! = 1 · 2 · ... · n` and `0! = 1`.

The casting board shows this number written in base `b`.

**For each question, find how many zeros stand at the end of `C(n, r)` in base `b`.**

Write the function `endingZeros(queries)` (in Python and C: `ending_zeros`), where each query is `n, r, b`.
