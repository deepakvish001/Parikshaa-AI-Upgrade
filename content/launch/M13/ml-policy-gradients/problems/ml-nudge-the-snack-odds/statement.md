A screen at the school fair suggests one of `k` snacks to every visitor. It looks at `d` numbers about the visitor (how hungry, how hot the day is and so on), the row $s$. Snack $j$ has its own row of weights $\theta_j$, and the screen draws a snack with the chances

$$\pi_j(s) = \frac{\exp(\theta_j \cdot s)}{\sum_{m} \exp(\theta_m \cdot s)}$$

After `n` visitors there is a log: what the screen saw, which snack $a_i$ it suggested, and how many points $G_i$ that brought. Points may be negative. The weights are judged by

$$J(\theta) = \frac{1}{n} \sum_{i=1}^{n} G_i \cdot \log \pi_{a_i}(s_i)$$

with the natural log. The log stays as it is; only the weights can move.

**Write `nudge(theta, seen, picks, points)`.** `theta` has the shape `(k, d)`, `seen` the shape `(n, d)`, and `picks` and `points` have the length `n`. Return $J$ and its gradient: an array of the shape `(k, d)` with $\partial J / \partial \theta_{jc}$ in row `j` and column `c`. Work the gradient out on paper first. Both must be right even when a score $\theta_j \cdot s$ is in the thousands. Do not change the inputs.
