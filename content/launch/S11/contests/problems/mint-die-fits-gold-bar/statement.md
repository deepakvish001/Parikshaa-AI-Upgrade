A gold bar has heights `t_i` at `n` points; a height `0` means unreadable. A die has `m` points with heights `p_j`; a height `0` means that point is cut away and touches nothing.

The die **fits** at position `i` if it lies fully on the bar, starting at point `i`, and there is one whole number `c` with `t_(i+j-1) - p_j = c` for **every** `j` where both `p_j` and `t_(i+j-1)` are not `0`. The number `c` may be negative, and may differ between positions. If no `j` has both heights non-zero, the die fits there.

**Find every position where the die fits.**

Write the function `fitPositions(bar, die)` (in Python and C: `fit_positions`) that returns these positions, counted from 1, in increasing order.
