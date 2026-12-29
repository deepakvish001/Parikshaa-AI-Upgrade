A scoreboard shows `1` before the first ball (ball number `0`). After every ball the number `x` becomes `(a · x) mod m`, the remainder of `a · x` on division by `m`. `a` and `m` have **no common factor**.

**Among balls `L` to `R`, both included, count those on which the board shows `b`, and give the first such ball.** If there is none, the count is `0` and the first ball is `-1`.

Write the function `ballWindow(a, b, m, L, R)` (in Python and C: `ball_window`) that returns the count and the first ball.
