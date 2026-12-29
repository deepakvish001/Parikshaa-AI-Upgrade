Reweight games played with loaded dice to estimate fair-dice averages, and report the effective number of games.

For game $i$, $g_i$ is the log chance of its rolls under fair dice and $r_i$ under the loaded dice. The weight is

$$w_i = \frac{\exp(g_i)}{\exp(r_i)}$$

For quantity $j$ with value $v_{ji}$:

$$m_j = \frac{\sum_i w_i v_{ji}}{\sum_i w_i}$$

$$E = \frac{\left(\sum_i w_i\right)^2}{\sum_i w_i^2}$$

($E = n$ with equal weights, 1 when one game holds all).

**Write `fair_means(values, log_fair, log_borrowed)`.** `values` has shape `(k, n)`; the logs are 1-D of length $n$.

**Return the array of the $k$ means and the number $E$.** Do not change the inputs.

- Logs can be as far from 0 as 5000, so weights may overflow a float; answers must still be right.
- `log_fair` may hold `-inf` (weight 0); at least one entry is finite. `log_borrowed` is always finite.

The surrounding program reads the cases and prints the results.
