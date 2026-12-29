Find the exact mean and variance of all rows from each worker's summary.

$K$ workers each take some of the rows of $D$ features. Worker $i$ reports only the count $n_i$, the mean $m_i$ and the variance $v_i$ (divisor $n_i$) of every feature:

$$m_i = \frac{1}{n_i} \sum_{r} x_r \qquad v_i = \frac{1}{n_i} \sum_{r} (x_r - m_i)^2$$

For every feature find:

- `mean`: the mean of all $N = \sum_i n_i$ rows;
- `var`: the variance of all $N$ rows around that mean, divisor $N$, **exactly** as if one machine had seen every row;
- `plain`: the plain average of the $v_i$, every worker counting the same.

Small tables hide some spread: if rows come from one source with variance $\sigma^2$, a table of $n$ rows shows on average

$$\mathbb{E}[v] = \frac{n - 1}{n} \sigma^2$$

- `share`: one number, the part of $\sigma^2$ that `plain` shows on average: the plain average of $\frac{n_i - 1}{n_i}$.

A worker with **no** rows (count 0, means and variances written as 0) is left out of everything, also out of the plain averages.

**Write `merge_tables(counts, means, variances)`.** `counts` is a 1-D whole-number array of length $K$; `means` and `variances` are `(K, D)`. Return `mean`, `var`, `plain` (length $D$) and `share`. Do not change the inputs. Means may be up to a million while variances are small.
