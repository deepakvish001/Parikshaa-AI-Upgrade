A warden counted the herons on an island every morning for `n` days. The diary got wet, so for day `i` we only know that the count was some whole number from `l[i]` to `r[i]`.

From one morning to the next, the count can **grow by at most `x`** (new herons fly in) or **fall by at most `y`** (herons fly away). It can also stay the same.

The **arrivals** of a full list of counts are the sum of all its rises. A fall adds nothing.

**Among all lists of counts that agree with the diary and with the two limits, find the smallest possible arrivals.** If no list agrees, the answer is `-1`.

Write the function `fewestArrivals(n, x, y, low, high)` (in Python and C: `fewest_arrivals`).
