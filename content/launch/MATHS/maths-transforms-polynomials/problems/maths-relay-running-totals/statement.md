Blue House earns points on every day of a very long sports season. The points of day `x` are `f(x)`, where `f` is a polynomial of degree at most `k`: `f(x) = a0 + a1·x + ... + ak·x^k`, with unknown coefficients. All values are taken modulo the prime 998244353. You are given `f(1), f(2), ..., f(k+1)`.

The scoreboard is **set to zero** before day `l`. From day `l` to day `r`, every evening it adds the points of the day, and then the house captain **writes down the number on the board**. The stretch score of `(l, r)` is the sum of all numbers he wrote, so day `l` appears in every one of them.

**Answer `q` questions: for each pair `l, r`, find the stretch score modulo 998244353.**

Write the function `seasonScores(k, points, queries)` (in Python and C: `season_scores`) that returns one score for each query.
