Compute a VQ-VAE style quantisation step: replace each code by its nearest stamp (codebook vector), and return the losses and gradients.

**Write `use_drawer(Z, E, G, gamma)`.** `Z` and `G` have shape `(n, k)`, `E` has shape `(m, k)`: `m` stamps.

Each code $z_i$ is replaced by the stamp $e_{s_i}$ at the smallest straight-line distance; stamps are numbered from 0, and on a tie the **lowest** wins. `G` row `i` is $\partial D / \partial q_i$, where $D$ is the decoder loss and $q_i = e_{s_i}$. With weight $\gamma$:

$$L = D + \frac{1}{n} \sum_{i=1}^{n} \|\bar{z}_i - e_{s_i}\|^2 + \frac{\gamma}{n} \sum_{i=1}^{n} \|z_i - \bar{e}_{s_i}\|^2$$

A bar means a fixed number: no gradient goes through it. So the second term (**drawer loss**) moves only stamps, and the third (**loyalty loss**, $\gamma$ included) only codes. For $D$, its gradient at $q_i$ is handed to $z_i$ unchanged, and stamps get nothing from $D$.

**Return, in this order:**

- `s`, the stamp numbers, `(n,)`;
- the drawer loss and the loyalty loss;
- the **busy count** $\exp(-\sum_j p_j \log p_j)$, natural log, where $p_j$ is the share of codes choosing stamp $j$; unused stamps add 0;
- the gradient of $L$ for `Z`, `(n, k)`;
- the gradient of $L$ for `E`, `(m, k)`.

Values in `Z` and `E` are multiples of `0.125`, so ties are exact. Do not change the inputs.
