Name unlabelled plants from `D` measurements with Gaussian Naive Bayes, trained on plants of known kind.

For each kind $c$ and measurement $j$, find the mean $\mu_{c,j}$ and the variance over the known plants of that kind: the mean squared distance from the mean, divided by $n_c$, not $n_c - 1$. A variance below `floor` is replaced by `floor`. Call the result $v_{c,j}$.

With $n$ known plants in all, the score of kind $c$ for a plant with measurements $x_j$ is

$$s_c = \log \frac{n_c}{n} - \frac{1}{2} \sum_{j} \left( \log(2 \pi v_{c,j}) + \frac{(x_j - \mu_{c,j})^2}{v_{c,j}} \right)$$

**Write `name_plants(X, y, K, floor, Q)`.** `X` has shape `(n, D)`, `y` holds `n` kinds from `0` to `K - 1`, `Q` has shape `(m, D)`. **Return the `m` chosen kinds and the `m` scores** of those kinds. The largest score wins; scores within `0.000001` of the largest count as equal, and then the **smallest** kind number is chosen, with its own score. Logs are natural. Every kind has at least one known plant.
