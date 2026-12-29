Compute the loss and gradients of a sparse autoencoder layer: it fines every neuron whose **mean** activity over the batch is far from a target.

**Write `sparse_step(X, W, b, V, c, rho, lam)`.** `X` holds `n` photos in rows, `d` numbers each. There are `h` neurons. With $\sigma(u) = 1 / (1 + e^{-u})$ on each number:

$$H = \sigma(X W + b), \quad \hat{X} = H V + c$$

`W` is `(d, h)`, `b` `(h,)`, `V` `(h, d)`, `c` `(d,)`. The **picture loss** is half the squared error of a photo, averaged over the batch:

$$\text{pic} = \frac{1}{2n} \sum_{i=1}^{n} \|\hat{x}_i - x_i\|^2$$

($\hat{x}_i$, $x_i$ are rows of $\hat{X}$, $X$.) The **rate** of neuron $j$ is $r_j = \frac{1}{n} \sum_i H_{ij}$. With target rate $\rho$, weight $\lambda$ and natural log:

$$\text{fine} = \lambda \sum_{j=1}^{h} \left( \rho \log\frac{\rho}{r_j} + (1 - \rho) \log\frac{1 - \rho}{1 - r_j} \right)$$

**Return, in this order:** `pic`, `fine`, the rates `(h,)`, the gradient of `pic + fine` for `b` `(h,)` and for `W` `(d, h)`. `V` and `c` stay fixed.

A neuron may be almost fully on, or off, for every photo: the values of $X W + b$ reach 500 in size. The fine and gradients must be right there too, without clipping the rates. Do not change the inputs.
