Change the depths of `n` platforms at the least cost, so that every ladder of a tree fits.

- Platform `i` now hangs at depth `d_i`. Depth is measured in metres below a mark on the wall.
- For `i = 2, ..., n`, a ladder will lead from platform `p_i` **down** to platform `i`. Its length can be set from `l_i` to `h_i` metres. So in the end platform `i` must be at least `l_i` and at most `h_i` metres deeper than platform `p_i`.
- Moving a platform up or down costs 1 rupee for every metre.
- New depths must be whole numbers. A platform may end above the mark; then its depth is negative.

**Return the least total cost after which every ladder fits.**

Write `leastShift(n, depth, up, low, high)` (in Python and C: `least_shift`) that returns it.
