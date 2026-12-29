Compute how mixed a pile of loan files is, with three numbers.

Each file has one of `k` results. `counts[c]` is the number of files with result $c$, $N$ their sum and $p_c = \text{counts}_c / N$.

$$E = -\sum_{c} p_c \log_2 p_c \qquad G = 1 - \sum_{c} p_c^2$$

A result with no file has $p_c = 0$ and adds **exactly 0** to $E$.

The third number is for repaid amounts $a_1, \ldots, a_m$ with mean $\bar{a}$; divide by $m$, **not** by $m - 1$:

$$V = \frac{1}{m} \sum_{i=1}^{m} (a_i - \bar{a})^2$$

**Write `how_mixed(counts, amounts)`.** `counts` is a 1-D integer array and `amounts` a 1-D float array. **Return the three numbers `E, G, V`.** Do not change the inputs.
