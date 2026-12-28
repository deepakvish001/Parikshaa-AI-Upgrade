A food app compares two kitchens on many metrics at once: cooking minutes, packing minutes, rating and so on. Kitchen A sent `n1` orders and kitchen B sent `n2`. One row is one order, one column is one metric. The kitchens may have different numbers of orders, and one may be far more uneven than the other, so **each kitchen keeps its own spread**.

For one metric let $\bar{a}$, $\bar{b}$ be the two means and $s_a^2$, $s_b^2$ the sample variances: the sum of squared distances from the mean divided by $n - 1$. The squared error of each mean is

$$e_a = \frac{s_a^2}{n_1} \qquad e_b = \frac{s_b^2}{n_2}$$

The gap, counted in steps of its own error, is

$$t = \frac{\bar{a} - \bar{b}}{\sqrt{e_a + e_b}}$$

To read `t` one must also know how far the estimated error can be trusted. That is told by the **degrees of freedom**: the more there are, the safer the estimate.

$$df = \frac{(e_a + e_b)^2}{\frac{e_a^2}{n_1 - 1} + \frac{e_b^2}{n_2 - 1}}$$

**Write `gap_per_metric(a, b)`.** `a` has shape `(n1, k)` and `b` has shape `(n2, k)`. Return two arrays of length `k`: all `t` and all `df`. If in one column all values of `a` are equal to each other **and** all values of `b` are equal to each other, there is no spread to measure: both its `t` and its `df` are `0`, even when the two means differ. Do not change the inputs.

The program around your function reads the cases and prints the results.
