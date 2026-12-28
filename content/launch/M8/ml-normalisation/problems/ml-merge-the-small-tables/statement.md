A batch of $N$ rows and $D$ features is too large for one machine, so $K$ workers each take a few of its rows. Worker $i$ holds $n_i$ rows and reports only three things: the count $n_i$, the mean $m_i$ of every feature, and the variance $v_i$ of every feature, with the divisor $n_i$:

$$m_i = \frac{1}{n_i} \sum_{r} x_r \qquad v_i = \frac{1}{n_i} \sum_{r} (x_r - m_i)^2$$

The rows themselves are gone. From the reports, find for every feature:

- `mean`: the mean of all $N = \sum_i n_i$ rows;
- `var`: the variance of all $N$ rows around that mean, with the divisor $N$, **exactly** as if one machine had seen every row;
- `plain`: the plain average of the variances $v_i$, where every worker counts the same.

Small tables also hide some of the spread. If all rows come from one source with variance $\sigma^2$, a table of $n$ rows shows on average only

$$\mathbb{E}[v] = \frac{n - 1}{n} \sigma^2$$

- `share`: one number, the part of $\sigma^2$ that `plain` shows on average. It is the plain average of $\frac{n_i - 1}{n_i}$.

A worker may have got **no** rows: its count is 0 and its means and variances are written as 0. Such a worker is left out of everything, also out of the two plain averages.

**Write `merge_tables(counts, means, variances)`.** `counts` is a 1-D whole-number array of length $K$; `means` and `variances` are arrays of shape $(K, D)$. Return `mean`, `var` and `plain`, 1-D arrays of length $D$, and the number `share`. Do not change the inputs.

The means may be large, up to a million, while the variances are small. The program around your function reads the cases and prints the results.
