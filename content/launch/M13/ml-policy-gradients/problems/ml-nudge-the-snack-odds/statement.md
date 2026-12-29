From a log of suggestions and points, compute the policy-gradient objective and its gradient by the weights.

**Write `nudge(theta, seen, picks, points)`.** `theta` `(k, d)`: snack $j$ has weights $\theta_j$. `seen` `(n, d)`: what was seen, row $s$. `picks`, `points` length `n`: snack $a_i$ suggested and points $G_i$ (may be negative).

$$\pi_j(s) = \frac{\exp(\theta_j \cdot s)}{\sum_{m} \exp(\theta_m \cdot s)}$$

$$J(\theta) = \frac{1}{n} \sum_{i=1}^{n} G_i \cdot \log \pi_{a_i}(s_i)$$

with natural log. The log stays fixed; only weights move.

**Return $J$ and its gradient**, a `(k, d)` array with $\partial J / \partial \theta_{jc}$ in row `j`, column `c`. Work it out on paper first. Both must be right even when a score $\theta_j \cdot s$ is in the thousands. Do not change the inputs.
