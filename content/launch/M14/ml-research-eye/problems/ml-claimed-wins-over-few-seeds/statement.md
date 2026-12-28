A handwriting lab trained `m` methods, each once with every seed `0` to `s - 1`. Runs with the same seed share the same data split and shuffle, so some seeds are kind to all methods and some are hard for all. A few runs crashed and have no score.

For `n` numbers with mean $\bar{x}$, the lab uses the sample standard deviation and a 95% interval:

$$sd = \sqrt{\frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}, \quad half = T(n-1) \cdot \frac{sd}{\sqrt{n}}$$

The interval goes from $\bar{x} - half$ to $\bar{x} + half$. $T(d)$ comes from a small printed table. If `d` is not in the table, take the entry of the **largest listed number below** `d`. With `n = 1` or `n = 0` there is no interval: `sd` and `half` are both reported as `-1`.

- **For each method** report $\bar{x}$, `sd` and `half` over its own finished runs.
- **For each claim** "method `a` beats method `b`" take the seeds on which **both** finished, and on each of them the difference: score of `a` minus score of `b`. Report the number of such seeds, the mean difference (`0` if there is no such seed) and its `half`. The verdict is `1` (holds) if the whole interval lies above 0, `-1` (the opposite holds) if it lies wholly below 0, and `0` (not shown) otherwise or without an interval.

**Write `check_wins(score, ran, df, tval, claims)`.** `score` and `ran` have shape `(m, s)`: whole-number scores, and `True` where the run finished (elsewhere `score` holds 0). `df` (rising, starts with 1) and `tval` are the printed table. `claims` has shape `(c, 2)` with the rows `a`, `b`. Return two float arrays: shape `(m, 3)` for the methods, and shape `(c, 4)` for the claims. Do not change the inputs.
