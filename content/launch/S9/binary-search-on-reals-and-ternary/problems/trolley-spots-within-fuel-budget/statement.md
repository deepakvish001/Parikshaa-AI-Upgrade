**Find the total length of all positions whose cost is at most `budget`.** If no position is cheap enough, answer `-1`. If only one single point is cheap enough, the length is `0`.

- A charging point is fixed at a position `x` on a number line, which can be any real number.
- Bay `i` is at position `pos[i]` and has a free cable of length `reach[i]`. Every metre beyond that costs `rate[i]` rupees. So bay `i` costs `rate[i] · max(0, |x − pos[i]| − reach[i])`.
- The cost of a position is the sum over all bays.

Write the function `goodStretch(pos, reach, rate, budget)` (in Python and C: `good_stretch`) that returns this length.
