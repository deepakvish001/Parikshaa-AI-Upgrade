**Choose a height `b_i`, any whole number, at every point so that the total error is as small as possible. Return that error.**

- A seam has `n` points. At point `i` its height is `a_i`.
- From one point to the next the arm can go **up by at most `U`** and **down by at most `D`**: `-D ≤ b_{i+1} - b_i ≤ U`.
- The error is the sum of `|b_i - a_i|` over all points.
- The first height `b_1` is free.

Write the function `leastError(a, U, D)` (in Python and C: `least_error`).
