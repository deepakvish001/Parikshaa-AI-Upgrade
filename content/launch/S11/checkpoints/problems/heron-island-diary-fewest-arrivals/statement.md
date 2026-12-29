Among all lists of daily counts that agree with a diary and two limits, find the smallest possible arrivals.

- For day `i` (of `n` days) the diary only says the heron count was a whole number from `l[i]` to `r[i]`.
- From one morning to the next the count can **grow by at most `x`** or **fall by at most `y`**. It can also stay the same.
- The **arrivals** of a list of counts are the sum of all its rises. A fall adds nothing.

Write the function `fewestArrivals(n, x, y, low, high)` (in Python and C: `fewest_arrivals`). **Return the smallest arrivals, or `-1` if no list agrees.**
