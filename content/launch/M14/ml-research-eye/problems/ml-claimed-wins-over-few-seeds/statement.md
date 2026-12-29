Check which "method a beats method b" claims hold, using 95% intervals over shared seeds.

**Write `check_wins(score, ran, df, tval, claims)`.** `score`, `ran` `(m, s)`: whole-number scores of `m` methods on seeds `0` to `s - 1`, and `True` where the run finished (else `score` holds 0). Runs with one seed share data split and shuffle. `df` (rising, starts at 1) and `tval` are a printed table. `claims` `(c, 2)`, rows `a`, `b`.

For `n` numbers with mean $\bar{x}$:

$$sd = \sqrt{\frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}, \quad half = T(n-1) \cdot \frac{sd}{\sqrt{n}}$$

Interval: $\bar{x} - half$ to $\bar{x} + half$. If `d` is not in the table, $T(d)$ is the entry of the **largest listed number below** `d`. With `n = 1` or `n = 0` there is no interval: `sd`, `half` are both `-1`.

- **Each method:** $\bar{x}$, `sd`, `half` over its finished runs.
- **Each claim:** on seeds where **both** finished, take score of `a` minus `b`. Report count of seeds, mean difference (`0` if none), its `half`, and verdict: `1` if the whole interval is above 0, `-1` if wholly below, `0` otherwise or without interval.

**Return `(m, 3)` for methods and `(c, 4)` for claims.** Do not change the inputs.
