Compare the exact distribution of the total of `n` balls with a normal approximation.

`counts[r]` balls gave exactly $r$ runs, $r = 0, \dots, m$, so one ball gives $r$ with chance `counts[r]` over the sum. Balls are independent; $S$ is the total of `n` balls, $F(s)$ its exact chance of at most $s$. The approximation uses a normal with the same mean $M$ and standard deviation $D$, at $s + 0.5$:

$$\text{gap} = \max_{s = 0, 1, \dots, n \cdot m} \left| F(s) - \Phi\left(\frac{s + 0.5 - M}{D}\right) \right|$$

$\Phi(z)$ is the standard normal CDF.

**Write `bell_gap(counts, n)`.** `counts` is a 1-D array of whole numbers.

**Return $M$, $D$ and the gap.** If every ball gives the same runs, $D = 0$: return gap `0.0`. Do not change the input.

`n` can be 2000, giving about 16000 totals, so be fast. The starter has `bell_cdf(z)`, which gives $\Phi$ for every number of an array.
