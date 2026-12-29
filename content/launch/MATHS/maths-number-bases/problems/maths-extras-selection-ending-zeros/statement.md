**For each question, find how many zeros stand at the end of `C(n, r)` written in base `b`.**

`C(n, r)` is the number of ways to pick `r` out of `n` people when order does not matter: `C(n, r) = n! / (r! · (n - r)!)`, where `n! = 1 · 2 · ... · n` and `0! = 1`.

Write the function `endingZeros(queries)` (in Python and C: `ending_zeros`), where each query is `n, r, b`.
