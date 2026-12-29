Compute the loss and gradient when the **same** layer reads two inputs.

`A` and `B` have shape `(n, d)` (row `i` of each is a pair), `W` `(d, m)`, `b` `(m,)`:

$$U = \tanh(A W + b), \quad V = \tanh(B W + b)$$

$q_i$ is the sum of $(U_{ij} - V_{ij})^2$ over the `m` outputs. `pull` `(n,)` holds $s_i$, positive for the same person and negative for different ones. The loss is

$$L = \frac{1}{n} \sum_{i=1}^{n} s_i \cdot q_i$$

The slope of $\tanh(z)$ is $1 - \tanh(z)^2$.

**Write `shared_step(A, B, W, b, pull)`.** **Return the loss $L$, the gradient `dW`** of shape `(d, m)` **and the gradient `db`** of shape `(m,)`. Do not change the inputs.
