`X` ki rows wali films ke diye 2-D map `Y` ke liye t-SNE ka gradient aur loss nikaalo. `ln` na likha ho to logs base 2.

**1. Data neighbours.** Width $\sigma_i > 0$ aur $D_{ij}$ `X` ki rows ke beech **squared** doori:

$$p_{j|i} = \frac{\exp(-D_{ij} / (2\sigma_i^2))}{\sum_{k \ne i} \exp(-D_{ik} / (2\sigma_i^2))}, \quad p_{i|i} = 0$$

$\sigma_i$ aisi chuni jaati hai ki

$$2^{H_i} = \text{perplexity}, \quad H_i = -\sum_{j \ne i} p_{j|i} \log_2 p_{j|i}$$

($p_{j|i} = 0$ wala term 0). $2^{H_i}$ $\sigma_i$ ke saath badhta hai, isliye theek ek width.

**2.**

$$P_{ij} = \frac{p_{j|i} + p_{i|j}}{2n}$$

**3. Map.** $i \ne j$ par $w_{ij} = 1 / (1 + \|y_i - y_j\|^2)$, $w_{ii} = 0$: $Q_{ij} = w_{ij} / \sum_{k,l} w_{kl}$, saare jodon par.

**4. Gradient:**

$$G_i = 4 \sum_{j} (P_{ij} - Q_{ij}) \, w_{ij} \, (y_i - y_j)$$

**`pull_and_push(X, Y, perplexity)` likho.** **`n` widths, `(n, 2)` shape ka array `G`** (force nahi, jo iska ulta hai) **aur mismatch return karo**:

$$\text{loss} = \sum_{i \ne j} P_{ij} \ln \frac{P_{ij}}{Q_{ij}}$$

jahan $P_{ij} = 0$ wala joda 0 jodta hai. Widths itni exact nikaalo ki 6 decimals sahi aayein. Inputs mat badalna.
