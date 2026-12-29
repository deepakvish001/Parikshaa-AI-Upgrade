For every board, find the number of the closest board that is strictly taller.

There are `n` boards in one straight row, numbered `1` to `n` from the left. Board `i` has height `h_i`. The distance between boards `i` and `j` is `|i − j|`.

If a taller board on the left and one on the right are equally close, take the **left** one. If no board anywhere is taller, the answer is `-1`.

**Return the answer for every board.**

Write the function `closestTaller(heights)` (in Python and C: `closest_taller`) that returns the `n` numbers.
