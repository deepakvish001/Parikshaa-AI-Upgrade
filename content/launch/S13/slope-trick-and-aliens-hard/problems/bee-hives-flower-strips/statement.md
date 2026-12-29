**Find the fewest rupees of changes so that every neighbouring pair of hives is within limits, or `-1`.** `n` hives stand in a row, hive `i` with `now[i]` frames.

For every one of the `n - 1` strips, if hives `i` and `i + 1` hold `x` and `y` frames, then `low[i] ≤ x + y ≤ high[i]`.

Adding or removing one frame in any hive costs 1 rupee. Frames come from and go to a store, so the total may change. A hive holds `0` or more frames.

Write `frameMoves(n, now, low, high)` (in Python and C: `frame_moves`) that returns this number.
