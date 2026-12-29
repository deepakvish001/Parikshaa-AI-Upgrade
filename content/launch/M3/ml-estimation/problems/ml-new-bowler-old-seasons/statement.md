Update a Beta prior with a bowler's record and return the posterior mean, mode and two predictive chances.

The prior for the wicket chance $\theta$ is

$$\text{height}(\theta) \propto \theta^{a - 1} (1 - \theta)^{b - 1}$$

($\propto$: scaled to area 1), with $a, b > 0$. The bowler took `wickets` in `balls` balls, independent given $\theta$. Multiply the height at every $\theta$ by the chance of that data and rescale.

**Write `bowler_forecast(a, b, wickets, balls, m, k)`.**

**Return four numbers from the updated belief:**

1. the mean of $\theta$;
2. the $\theta$ where the curve is highest (if it only falls from 0 to 1 it is 0, if it only rises it is 1, also if unbounded there). If **both** powers are 0 or less, there is no single highest place: return the mean again;
3. the chance of **exactly** `k` wickets in the next `m` balls;
4. the chance of **at least** `k` wickets in them.

For 3 and 4 average the chance over the whole updated curve. If `k > m` both are 0. `m` can be 100000. The surrounding program reads the cases and prints the results.
