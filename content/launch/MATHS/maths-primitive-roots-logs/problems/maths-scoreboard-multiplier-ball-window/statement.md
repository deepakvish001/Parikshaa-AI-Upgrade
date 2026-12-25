A practice scoreboard at the cricket ground has a strange display. Before the first ball (ball number `0`) it shows `1`. After every ball the number `x` changes to `(a · x) mod m`, the remainder of `a · x` on division by `m`. Here `a` and `m` have **no common factor**.

The coach watches the balls numbered from `L` to `R`, both included. **Count the balls in this window on which the board shows `b`, and give the first such ball.**

If there is none, the count is `0` and the first ball is `-1`.

Write the function `ballWindow(a, b, m, L, R)` (in Python and C: `ball_window`) that returns the count and the first ball.
