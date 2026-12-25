A tanpura player tunes a short string against a long one. A tuning is a ratio `p / q` of two whole numbers with `1 ≤ p` and `1 ≤ q ≤ n`. Two tunings that have the same value, like `1/2` and `2/4`, sound the same and count once.

A raga allows only the values from `a/b` to `c/d`, both ends included, where `0 < a/b ≤ c/d ≤ 1`.

**For each of `t` ragas, count the different values the player can tune.** If no value fits, the answer is `0`.

Write the function `countRatios(n, a, b, c, d)` (in Python and C: `count_ratios`) for one raga.
