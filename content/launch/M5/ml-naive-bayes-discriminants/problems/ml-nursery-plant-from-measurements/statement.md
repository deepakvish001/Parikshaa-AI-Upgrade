Some pots in a plant nursery have lost their labels. The gardener has measured `D` things (leaf length, height, …) on plants whose kind is known, and now measures the unknown ones.

For each kind $c$ and each measurement $j$, find the mean $\mu_{c,j}$ and the variance over the known plants of that kind. The variance is the mean squared distance from the mean: divide by the number of plants $n_c$, not by $n_c - 1$. If a variance is below `floor`, use `floor` in its place. Call the result $v_{c,j}$.

With $n$ known plants in all, the score of kind $c$ for a plant with measurements $x_j$ is

$$s_c = \log \frac{n_c}{n} - \frac{1}{2} \sum_{j} \left( \log(2 \pi v_{c,j}) + \frac{(x_j - \mu_{c,j})^2}{v_{c,j}} \right)$$

**Write `name_plants(X, y, K, floor, Q)`.** `X` has shape `(n, D)`, `y` holds `n` kinds from `0` to `K - 1`, and `Q` has shape `(m, D)`. Return the `m` chosen kinds and the `m` scores of the chosen kinds. The largest score wins; scores within `0.000001` of the largest count as equal, and then the **smallest** kind number is chosen, with its own score. Logs are natural. Every kind has at least one known plant.

The program around your function reads the cases and prints the results.
