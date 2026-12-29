For each column, compute Welch's t-statistic and degrees of freedom between two samples of unequal spread.

Kitchen A sent `n1` orders and kitchen B `n2`; one row per order, one column per metric. **Each kitchen keeps its own spread.**

For one metric, with means $\bar{a}$, $\bar{b}$ and sample variances $s_a^2$, $s_b^2$ (denominator $n - 1$):

$$e_a = \frac{s_a^2}{n_1} \qquad e_b = \frac{s_b^2}{n_2}$$

$$t = \frac{\bar{a} - \bar{b}}{\sqrt{e_a + e_b}}$$

$$df = \frac{(e_a + e_b)^2}{\frac{e_a^2}{n_1 - 1} + \frac{e_b^2}{n_2 - 1}}$$

**Write `gap_per_metric(a, b)`.** `a` has shape `(n1, k)`, `b` `(n2, k)`.

**Return two arrays of length `k`: all `t` and all `df`.** If in a column all values of `a` are equal **and** all values of `b` are equal, both `t` and `df` are `0`, even when the means differ. Do not change the inputs.

The surrounding program reads the cases and prints the results.
