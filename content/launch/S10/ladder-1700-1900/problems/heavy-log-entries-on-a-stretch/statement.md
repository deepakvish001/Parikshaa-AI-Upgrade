`n` bags stand in a row on the loading belt, numbered `1` to `n`. Bag `i` belongs to flight `f[i]` and weighs `w[i]`.

A loader on a shift takes only the bags `l` to `r`, one by one from left to right. He writes a bag into his log when it is **strictly heavier than every bag of the same flight that he has already taken** in this shift. So the first bag of each flight in the shift is always written. Bags taken by someone before bag `l` do not count.

**For each of `q` shifts `l r`, find how many bags he writes into the log.**

Write the function `heavyLog(flight, weight, queries)` (in Python and C: `heavy_log`) that returns one number per shift.
