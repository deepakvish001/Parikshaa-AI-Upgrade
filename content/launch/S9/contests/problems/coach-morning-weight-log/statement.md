Before a dangal, the coach weighs Bablu every morning for `n` days. The register must show these facts:

- on day `1` Bablu weighs `a` kg, and on day `n` he weighs `b` kg;
- from one morning to the next his weight changes by **exactly** `1` kg, up or down, never by zero;
- on every day his weight stays between `lo` and `hi` kg, both included.

The pages in the middle are lost. **Write any register of `n` weights that fits all these facts, or say that none exists.**

Write the function `weightLog(n, a, b, lo, hi)` (in Python and C: `weight_log`) that returns the `n` weights. If no register exists, it returns an empty result.
