On a honey farm near Muzaffarpur, `n` hives stand in a row. Hive `i` now holds `now[i]` frames of bees. Between hive `i` and hive `i + 1` lies a strip of flowers, and the bees of both hives visit it.

A strip needs enough bees, but not too many. If hive `i` holds `x` frames and hive `i + 1` holds `y` frames, then `low[i] ≤ x + y ≤ high[i]` must be true. This must hold for all `n - 1` strips.

The farmer can put one frame into any hive or take one frame out of it. Each such change costs 1 rupee. New frames come from a store, and removed frames go to the store, so the total number of frames may change. A hive can hold any number of frames from `0` up, but never a negative number.

**Find the least number of rupees after which all strips are fine.** If no way exists, the answer is `-1`.

Write the function `frameMoves(n, now, low, high)` (in Python and C: `frame_moves`) that returns this number.
