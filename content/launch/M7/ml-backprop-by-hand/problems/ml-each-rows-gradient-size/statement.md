A dance contest in Imphal trains a network on old score cards. One odd card can pull all the weights, so each card gets a **limit** on how hard it may pull.

The network has `L` layers. With $A_0 = X$ of shape `(n, d)`, one row per card, layer $l$ computes

$$Z_l = A_{l-1} W_l + b_l$$

`Ws` and `bs` are lists: the matrix $W_l$ has the shape (size in, size out) and $b_l$ the shape (size out,). After every layer but the last comes a ReLU, $A_l = \max(0, Z_l)$, whose slope at exactly 0 is 0. The last $Z_L$ holds the scores of the `k` classes. The loss of row $i$ alone, with the right class $y_i$ and the natural log, is

$$\ell_i = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

where $s$ is row $i$ of $Z_L$ and $y$ stands for $y_i$. Let $g_i$ be the gradient of $\ell_i$ with respect to **all** numbers of **all** $W_l$ and $b_l$ together, as one long list. Its size is the root of the sum of the squares:

$$\|g_i\| = \sqrt{\sum_q g_{iq}^2}$$

A row whose size is above `limit` has its whole $g_i$ made shorter so that its size is exactly `limit`. All other rows stay as they are. Then the rows are added up (a sum, not a mean).

**Write `calm_gradient(X, Ws, bs, y, limit)`.** Return three things: the array of the `n` sizes $\|g_i\|$ **before** shortening, then two lists `dWs` and `dbs` with the added-up gradient for each layer, in the shapes of `Ws` and `bs`. Do not change the inputs.

With 20,000 rows and 20,000 weights, one gradient per row would fill 3 GB; you have 512 MB.

The program around your function reads the cases and prints the results.
