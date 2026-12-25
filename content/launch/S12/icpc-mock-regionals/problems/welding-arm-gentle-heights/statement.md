A welding robot follows a seam through `n` points. At point `i` the seam is at height `a_i`. The robot's tip is at a height `b_i` that you choose, any whole number.

The arm cannot jerk: from one point to the next it can go **up by at most `U`** and **down by at most `D`**. That is, `-D ≤ b_{i+1} - b_i ≤ U`.

The error of the weld is the sum of `|b_i - a_i|` over all points.

**Find the smallest possible error.** The first height `b_1` is free.

Write the function `leastError(a, U, D)` (in Python and C: `least_error`).
