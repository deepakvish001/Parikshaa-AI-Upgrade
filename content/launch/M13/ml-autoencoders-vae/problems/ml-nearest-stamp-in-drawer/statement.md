A print shop has a drawer with `m` stamps. Each stamp is a list of `k` numbers. An encoder makes `n` codes, also of `k` numbers, but the printer may use only stamps. So every code $z_i$ is replaced by the stamp $e_{s_i}$ at the smallest straight-line distance, and $s_i$ is the number of that stamp, counted from 0. On a tie the **lowest** number wins.

The decoder sees only the chosen stamps $q_i = e_{s_i}$ and has a loss $D$. You are given its gradient `G`: row `i` is $\partial D / \partial q_i$. The full loss adds two terms, where $\gamma$ is a given weight:

$$L = D + \frac{1}{n} \sum_{i=1}^{n} \|\bar{z}_i - e_{s_i}\|^2 + \frac{\gamma}{n} \sum_{i=1}^{n} \|z_i - \bar{e}_{s_i}\|^2$$

A bar means "treat this as a fixed number": no gradient goes through it. So the second term (**drawer loss**) moves only stamps, and the third (**loyalty loss**, with $\gamma$ included) moves only codes. Choosing a stamp has no slope, so one more rule is used for $D$: its gradient at $q_i$ is handed to $z_i$ unchanged, and the stamps get nothing from $D$.

**Write `use_drawer(Z, E, G, gamma)`** for `Z` and `G` of shape `(n, k)` and `E` of shape `(m, k)`. Return, in this order:

- `s`, the stamp numbers, shape `(n,)`;
- the drawer loss and the loyalty loss;
- the **busy count** $\exp(-\sum_j p_j \log p_j)$ with the natural log, where $p_j$ is the share of codes that chose stamp $j$; unused stamps add 0;
- the gradient of $L$ for `Z`, shape `(n, k)`;
- the gradient of $L$ for `E`, shape `(m, k)`.

All numbers in `Z` and `E` are multiples of `0.125`, so squared distances are exact and ties are real. Do not change the inputs.
