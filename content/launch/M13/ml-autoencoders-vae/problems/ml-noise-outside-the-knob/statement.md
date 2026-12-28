Some networks do not turn a photo into one fixed code. For each of the `k` numbers of the code they give a **mean** $\mu$ and the natural logarithm of the **variance**, $\ell = \log \sigma^2$. The code is then drawn at random from the bell curve with that mean and variance. To train such a network we must know how the loss changes when $\mu$ or $\ell$ moves a little, although there is dice in the middle.

Here the dice are thrown in advance. `eps` holds draws from the bell curve with mean 0 and variance 1, and draw `s` of the code of photo `i` is

$$z_{sij} = \mu_{ij} + \sigma_{ij} \cdot \epsilon_{sij}$$

where $\sigma$ is the standard deviation, the square root of the variance. The picture and the examples call it the **spread**.

The loss of photo `i` is the **mean over the `S` draws** of

$$L(z) = \frac{1}{2} \sum_{p=1}^{d} \left( \sum_{j=1}^{k} z_j A_{jp} - x_p \right)^2$$

Here `x` is row `i` of `X`, and `A` holds fixed decoder weights. The starter has `loss_slope(z, A, X)`, which gives $\partial L / \partial z$ for codes of shape `(n, k)` or `(S, n, k)`, in the same shape.

**Write `draw_and_send_back(mu, logvar, eps, A, X)`.** The shapes are `(n, k)`, `(n, k)`, `(S, n, k)`, `(k, d)` and `(n, d)`. Return three arrays:

- all codes `z`, shape `(S, n, k)`;
- the gradient of each photo's loss by its own $\mu$, shape `(n, k)`;
- the gradient of each photo's loss by its own $\ell$, shape `(n, k)`.

The noise stays as it is when $\mu$ or $\ell$ moves. Do not average over the photos.
