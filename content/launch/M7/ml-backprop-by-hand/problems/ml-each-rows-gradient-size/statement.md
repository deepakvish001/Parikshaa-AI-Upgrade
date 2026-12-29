Compute every row's gradient norm in a ReLU network, clip each row to `limit`, and add them up.

With $A_0 = X$ of shape `(n, d)`, layer $l$ of `L` computes

$$Z_l = A_{l-1} W_l + b_l$$

`Ws` and `bs` are lists: $W_l$ has shape (size in, size out), $b_l$ (size out,). After every layer but the last comes ReLU, $A_l = \max(0, Z_l)$, slope 0 at exactly 0. $Z_L$ holds the scores of `k` classes. The loss of row $i$, with right class $y_i$ and natural log:

$$\ell_i = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

where $s$ is row $i$ of $Z_L$ and $y$ stands for $y_i$. Let $g_i$ be the gradient of $\ell_i$ for **all** numbers of **all** $W_l$ and $b_l$ as one long list:

$$\|g_i\| = \sqrt{\sum_q g_{iq}^2}$$

A row whose size is above `limit` has its whole $g_i$ shortened to size exactly `limit`; others stay. Then the rows are **summed** (not averaged).

**Write `calm_gradient(X, Ws, bs, y, limit)`.** **Return** the array of the `n` sizes $\|g_i\|$ **before** shortening, then two lists `dWs` and `dbs` with the summed gradient per layer, in the shapes of `Ws` and `bs`. Do not change the inputs.

With 20,000 rows and 20,000 weights, one gradient per row would fill 3 GB; you have 512 MB.
