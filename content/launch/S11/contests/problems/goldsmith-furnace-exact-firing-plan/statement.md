For each of `n` days, `v[i]` is the gain of keeping a furnace lit (it can be negative). **Find the largest total gain.**

- The furnace is lit **exactly `k` times**.
- Each firing covers days in a row: at least `lo` and at most `hi` days.
- After a firing ends, the furnace must stay cold for **at least `c` whole days** before the next one starts.
- Days with no firing gain nothing.

If `k` firings cannot fit into `n` days, the answer is `impossible`.

Write the function `bestFirings(v, k, lo, hi, c)` (in Python and C: `best_firings`) that returns the largest total.
