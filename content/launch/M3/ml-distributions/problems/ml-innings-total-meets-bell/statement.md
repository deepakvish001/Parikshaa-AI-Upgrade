A batter's old scorebook says how often each number of runs came off one ball: `counts[r]` balls gave exactly $r$ runs, for $r = 0, 1, \dots, m$. So one ball gives $r$ runs with the chance `counts[r]` divided by the sum of all counts. Balls do not influence each other.

The coach plans for the total $S$ of `n` balls. A friend says: "Forget the scorebook, use a bell curve with the same mean and the same variance as $S$." How wrong can the friend be?

- The exact chance of a total of at most $s$ is $F(s)$.
- The friend's answer is the chance that a value from that bell curve is at most $s + 0.5$. The extra half run is there because totals are whole numbers: the total $s$ owns the stretch from $s - 0.5$ to $s + 0.5$.

$$\text{gap} = \max_{s = 0, 1, \dots, n \cdot m} \left| F(s) - \Phi\left(\frac{s + 0.5 - M}{D}\right) \right|$$

Here $M$ is the mean of $S$, $D$ is the standard deviation of $S$ (the square root of its variance), and $\Phi(z)$ is the chance that a value from the bell with mean 0 and sd 1 is at most $z$.

**Write `bell_gap(counts, n)`.** `counts` is a 1-D array of whole numbers. Return $M$, $D$ and the gap. If every ball gives the same runs, then $D = 0$: return the gap `0.0` in that case. Do not change the input. `n` can be 2000, and then there can be about 16000 different totals, so the function must also be fast.

The starter has a ready function `bell_cdf(z)`, which gives $\Phi$ for every number of an array.
