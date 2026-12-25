A goldsmith has written down, for each of the next `n` days, the gain `v[i]` of keeping her furnace lit on that day. Gain can be negative.

She must light the furnace **exactly `k` times**. Each firing covers some days in a row: at least `lo` days and at most `hi` days. After a firing ends, the furnace must stay cold for **at least `c` whole days** before the next one starts. Days with no firing gain nothing.

**Find the largest total gain.** If `k` firings cannot fit into `n` days, the answer is `impossible`.

Write the function `bestFirings(v, k, lo, hi, c)` (in Python and C: `best_firings`) that returns the largest total.
