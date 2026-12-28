A film archive describes each of `n` films by `d` numbers, one row of `X`. It also has a flat map: row $i$ of `Y` is the place of film $i$ on paper. Films that are alike should be near each other on the map. Before moving the films, we want to know the force on each one. All logarithms below have base 2 unless `ln` is written.

**1. Neighbours in the data.** Every film $i$ has its own width $\sigma_i > 0$. With $D_{ij}$ the **squared** distance between rows $i$ and $j$ of `X`,

$$p_{j|i} = \frac{\exp(-D_{ij} / (2\sigma_i^2))}{\sum_{k \ne i} \exp(-D_{ik} / (2\sigma_i^2))}, \quad p_{i|i} = 0$$

The width is chosen so that film $i$ has the wanted number of real neighbours, the `perplexity`:

$$2^{H_i} = \text{perplexity}, \quad H_i = -\sum_{j \ne i} p_{j|i} \log_2 p_{j|i}$$

A term with $p_{j|i} = 0$ counts as 0. $2^{H_i}$ grows with $\sigma_i$, so there is exactly one such width.

**2. One table for the pairs.**

$$P_{ij} = \frac{p_{j|i} + p_{i|j}}{2n}$$

**3. Neighbours on the map.** With $w_{ij} = 1 / (1 + \|y_i - y_j\|^2)$ for $i \ne j$ and $w_{ii} = 0$, let $Q_{ij} = w_{ij} / \sum_{k,l} w_{kl}$, the sum running over all pairs.

**4. The gradient**, one row with two numbers per film:

$$G_i = 4 \sum_{j} (P_{ij} - Q_{ij}) \, w_{ij} \, (y_i - y_j)$$

The force on a film points **against** its row of $G$. Return $G$ itself, not the force.

**Write `pull_and_push(X, Y, perplexity)`.** Return the `n` widths, the array `G` of shape `(n, 2)`, and the mismatch

$$\text{loss} = \sum_{i \ne j} P_{ij} \ln \frac{P_{ij}}{Q_{ij}}$$

where a pair with $P_{ij} = 0$ adds 0. Find the widths precisely enough for 6 correct decimals; how you search is up to you. Do not change the inputs.
