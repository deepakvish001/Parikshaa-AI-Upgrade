A new bowler has bowled only a few balls. What is his chance $\theta$ of a wicket on one ball? The coach has seen many new bowlers in old seasons, and his belief about $\theta$, before the first ball, is a curve over the values from 0 to 1:

$$\text{height}(\theta) \propto \theta^{a - 1} (1 - \theta)^{b - 1}$$

The sign $\propto$ means: the curve is scaled so that the area under it is 1. The numbers $a > 0$ and $b > 0$ come from the old seasons.

Then the new bowler takes `wickets` wickets in `balls` balls. For a fixed $\theta$ the balls do not depend on each other. The coach **updates** his belief: he multiplies the height at every $\theta$ by the chance of what was seen if that $\theta$ is true, and scales the curve to area 1 again.

**Write `bowler_forecast(a, b, wickets, balls, m, k)`.** Return four numbers from the updated belief:

1. the mean of $\theta$ under the curve;
2. the $\theta$ where the curve is highest. If it only falls from 0 to 1 this is 0, if it only rises it is 1, also when it grows without limit there. If the curve has no single highest place because **both** of its powers are 0 or less, return the mean again;
3. the chance that he takes **exactly** `k` wickets in his next `m` balls;
4. the chance that he takes **at least** `k` wickets in them.

For 3 and 4 the coach does not pick one $\theta$: he averages the chance over the whole updated curve. If `k > m` both are 0. `m` can be 100000.

The program around your function reads the cases and prints the results.
