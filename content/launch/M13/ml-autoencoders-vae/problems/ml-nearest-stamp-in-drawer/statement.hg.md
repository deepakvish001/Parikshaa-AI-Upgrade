VQ-VAE jaisa quantisation step nikaalo: har code ko uske sabse paas wale stamp (codebook vector) se badlo, aur losses aur gradients return karo.

**`use_drawer(Z, E, G, gamma)` likho.** `Z` aur `G` ka shape `(n, k)`, `E` ka `(m, k)` hai: `m` stamps.

Har code $z_i$ ki jagah sabse kam seedhi doori wala stamp $e_{s_i}$ aata hai; stamps 0 se numbered hain, tie par **sabse chhota** number jeetta hai. `G` ki row `i`, $\partial D / \partial q_i$ hai, jahan $D$ decoder loss aur $q_i = e_{s_i}$ hai. Weight $\gamma$ ke saath:

$$L = D + \frac{1}{n} \sum_{i=1}^{n} \|\bar{z}_i - e_{s_i}\|^2 + \frac{\gamma}{n} \sum_{i=1}^{n} \|z_i - \bar{e}_{s_i}\|^2$$

Bar ka matlab fixed number: usse gradient nahi jaata. To doosra term (**drawer loss**) sirf stamps ko hilata hai, teesra (**loyalty loss**, $\gamma$ samet) sirf codes ko. $D$ ke liye $q_i$ par uska gradient jaisa ka taisa $z_i$ ko de do, stamps ko $D$ se kuch nahi milta.

**Is order mein return karo:**

- `s`, stamp numbers, `(n,)`;
- drawer loss aur loyalty loss;
- **busy count** $\exp(-\sum_j p_j \log p_j)$, natural log, jahan $p_j$ stamp $j$ chunne wale codes ka hissa hai; bina use wale stamps 0 jodte hain;
- `Z` ke liye $L$ ka gradient, `(n, k)`;
- `E` ke liye $L$ ka gradient, `(m, k)`.

`Z` aur `E` ki values `0.125` ke multiples hain, isliye ties exact hain. Inputs ko mat badalna.
