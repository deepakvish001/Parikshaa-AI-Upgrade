For each range, count the bags that are heavier than every earlier bag of the same flight in that range.

`n` bags stand in a row, numbered `1` to `n`. Bag `i` belongs to flight `f[i]` and weighs `w[i]`.

A shift takes only the bags `l` to `r`, one by one from left to right. A bag goes into the log when it is **strictly heavier than every bag of the same flight already taken** in this shift. So the first bag of each flight in the shift is always logged. Bags before `l` do not count.

**For each of `q` shifts `l r`, return how many bags are logged.**

Write the function `heavyLog(flight, weight, queries)` (in Python and C: `heavy_log`).
