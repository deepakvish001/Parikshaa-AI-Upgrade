A photo lab wants a hidden layer in which each neuron is on for only a few photos. It adds a fine for every neuron whose **mean** activity over the batch is far from a target.

`X` holds `n` photos in rows, `d` numbers each. The layer has `h` neurons. With $\sigma(u) = 1 / (1 + e^{-u})$ on each number,

$$H = \sigma(X W + b), \quad \hat{X} = H V + c$$

`W` has shape `(d, h)`, `b` `(h,)`, `V` `(h, d)` and `c` `(d,)`. The **picture loss** is half the squared error of a photo, averaged over the batch:

$$\text{pic} = \frac{1}{2n} \sum_{i=1}^{n} \|\hat{x}_i - x_i\|^2$$

where $\hat{x}_i$ and $x_i$ are the rows of $\hat{X}$ and $X$. The **rate** of neuron $j$ is its mean activity, $r_j = \frac{1}{n} \sum_i H_{ij}$. With the target rate $\rho$, the weight $\lambda$ and the natural log, the **fine** is

$$\text{fine} = \lambda \sum_{j=1}^{h} \left( \rho \log\frac{\rho}{r_j} + (1 - \rho) \log\frac{1 - \rho}{1 - r_j} \right)$$

**Write `sparse_step(X, W, b, V, c, rho, lam)`.** Return, in this order: `pic`, `fine`, the rates (shape `(h,)`), the gradient of `pic + fine` for `b` (shape `(h,)`) and the gradient of `pic + fine` for `W` (shape `(d, h)`). `V` and `c` stay fixed here.

A neuron may be almost fully on, or almost fully off, for every photo: the numbers of $X W + b$ go up to 500 in size. The fine and the gradients must be right there too, without clipping the rates. Do not change the inputs.
