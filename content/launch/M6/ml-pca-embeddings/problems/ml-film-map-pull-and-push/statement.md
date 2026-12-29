Compute the t-SNE gradient and loss for a given 2-D map `Y` of films described by rows of `X`. Logs are base 2 unless `ln` is written.

**1. Data neighbours.** With width $\sigma_i > 0$ and $D_{ij}$ the **squared** distance between rows of `X`:

$$p_{j|i} = \frac{\exp(-D_{ij} / (2\sigma_i^2))}{\sum_{k \ne i} \exp(-D_{ik} / (2\sigma_i^2))}, \quad p_{i|i} = 0$$

$\sigma_i$ is chosen so that

$$2^{H_i} = \text{perplexity}, \quad H_i = -\sum_{j \ne i} p_{j|i} \log_2 p_{j|i}$$

(a term with $p_{j|i} = 0$ is 0). $2^{H_i}$ grows with $\sigma_i$, so there is exactly one width.

**2.**

$$P_{ij} = \frac{p_{j|i} + p_{i|j}}{2n}$$

**3. Map.** With $w_{ij} = 1 / (1 + \|y_i - y_j\|^2)$ for $i \ne j$, $w_{ii} = 0$: $Q_{ij} = w_{ij} / \sum_{k,l} w_{kl}$, over all pairs.

**4. Gradient:**

$$G_i = 4 \sum_{j} (P_{ij} - Q_{ij}) \, w_{ij} \, (y_i - y_j)$$

**Write `pull_and_push(X, Y, perplexity)`.** **Return the `n` widths, the array `G`** of shape `(n, 2)` (not the force, which is its negative), **and the mismatch**

$$\text{loss} = \sum_{i \ne j} P_{ij} \ln \frac{P_{ij}}{Q_{ij}}$$

where a pair with $P_{ij} = 0$ adds 0. Find widths precisely enough for 6 correct decimals. Do not change the inputs.
