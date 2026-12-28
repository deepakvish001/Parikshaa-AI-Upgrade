A loan desk puts its old files into piles. A good pile holds only one kind of file. The desk wants numbers that say **how mixed** a pile is.

Each file has one of `k` results (paid, late, never paid, ...). `counts[c]` is the number of files with result $c$, $N$ is the sum of all counts and $p_c = \text{counts}_c / N$ is the share of result $c$. The first two numbers are

$$E = -\sum_{c} p_c \log_2 p_c \qquad G = 1 - \sum_{c} p_c^2$$

A result with no file has $p_c = 0$ and adds **exactly 0** to $E$.

The desk also has a list of repaid amounts $a_1, \ldots, a_m$ with mean $\bar{a}$. The third number is the mean of the squared distances from the mean. Divide by $m$, **not** by $m - 1$:

$$V = \frac{1}{m} \sum_{i=1}^{m} (a_i - \bar{a})^2$$

**Write `how_mixed(counts, amounts)`.** `counts` is a 1-D integer array and `amounts` a 1-D float array. Return the three numbers `E, G, V`. Do not change the inputs.

The program around your function reads the cases and prints the results.
