The points of day `x` are `f(x)`, where `f` is a polynomial of degree at most `k`: `f(x) = a0 + a1·x + ... + ak·x^k`, with unknown coefficients. All values are modulo the prime 998244353. You are given `f(1), f(2), ..., f(k+1)`.

A scoreboard is **set to zero** before day `l`. From day `l` to day `r`, every evening it adds the day's points, and then the number on the board is **written down**. The stretch score of `(l, r)` is the sum of all numbers written, so day `l` appears in every one of them.

**For each of `q` pairs `l, r`, find the stretch score modulo 998244353.**

Write the function `seasonScores(k, points, queries)` (in Python and C: `season_scores`) that returns one score for each query.
