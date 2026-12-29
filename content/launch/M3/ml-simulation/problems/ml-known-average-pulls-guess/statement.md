Reduce the noise of an average score using side numbers whose true means are known.

Run $i$ has score $y_i$ and side numbers $x_{ij}$ with known means $m_j$. For weights $b$ the corrected score is

$$z_i = y_i - \sum_{j=1}^{k} b_j \, (x_{ij} - m_j)$$

Choose $b$ to minimise $\sum_i (z_i - \bar z)^2$. If many give the same minimum, take the one with smallest $\sum_j b_j^2$. So a column equal in all runs gets weight 0, and a duplicated column shares its weight equally.

**Write `pull_guess(y, x, m)`.** `y` `(n,)`, `x` `(n, k)`, `m` `(k,)`, floats.

**Return three things:**

1. the mean $\bar z$;
2. the spread left, $\sum_i (z_i - \bar z)^2 \,/\, \sum_i (y_i - \bar y)^2$, or `1.0` if all scores are equal;
3. the array of `k` weights.

Columns are either tied exactly or clearly not. Treat a spread below $10^{-10}$ of the largest one as zero.
