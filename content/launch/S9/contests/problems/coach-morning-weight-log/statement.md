**Write any list of `n` daily weights that fits all the rules below, or say that none exists.**

- On day `1` the weight is `a` kg, and on day `n` it is `b` kg.
- From one day to the next the weight changes by **exactly** `1` kg, up or down, never by zero.
- On every day the weight stays between `lo` and `hi` kg, both included.

Write the function `weightLog(n, a, b, lo, hi)` (in Python and C: `weight_log`) that **returns the `n` weights**. If no such list exists, it returns an empty result.
