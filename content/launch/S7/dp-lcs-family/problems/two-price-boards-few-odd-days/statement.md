Find the longest pair of equal-length stretches, one from each string, that differ on at most `k` days.

The strings `a` and `b` give how a price moved in two markets, one letter a day: `u` for up, `d` for down, `s` for the same. You pick a stretch of days in the first and a stretch of the **same length** in the second. The stretches may start on different days, and are compared day by day.

**Return the longest length such that the two stretches differ on at most `k` days.** The length can be `0`.

Write the function `almostSame(a, b, k)` (in Python and C: `almost_same`).
