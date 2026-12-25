`n` platforms hang in a wide mine shaft. Depth is measured in metres below a mark on the wall. Platform `i` now hangs at depth `d_i`.

New ladders are coming. For `i = 2, ..., n`, one ladder will lead from platform `p_i` **down** to platform `i`. This ladder can be set to any length from `l_i` to `h_i` metres. So, when the work is done, platform `i` must be at least `l_i` and at most `h_i` metres deeper than platform `p_i`.

The platforms can be moved first. Moving a platform up or down costs 1 rupee for every metre. New depths must be whole numbers. A platform may also end above the mark; then its depth is a negative number.

**Find the least total cost after which every ladder fits.**

Write the function `leastShift(n, depth, up, low, high)` (in Python and C: `least_shift`) that returns it.
