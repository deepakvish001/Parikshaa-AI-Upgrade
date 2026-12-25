The royal mint has a long gold bar, measured at `n` points in a row: the height at point `i` is `t_i`. Some points are too scratched to read, and their height is written as `0`.

A **die** (a metal stamp) has `m` points in a row with heights `p_j`. A height `0` on the die means that point is cut away, so it touches nothing.

The die **fits** at position `i` if it lies fully on the bar, starting at point `i`, and there is one whole number `c` with `t_(i+j-1) - p_j = c` for **every** `j` where both `p_j` and `t_(i+j-1)` are not `0`. The number `c` is the press depth. It may be negative, and it may be different at different positions. If no `j` has both heights non-zero, the die fits there.

**Find every position where the die fits.**

Write the function `fitPositions(bar, die)` (in Python and C: `fit_positions`) that returns these positions, counted from 1, in increasing order.
