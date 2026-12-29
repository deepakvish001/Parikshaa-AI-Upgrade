Draw VAE codes with the reparameterisation trick and send the gradients back to the mean and log variance.

**Write `draw_and_send_back(mu, logvar, eps, A, X)`.** Shapes: `(n, k)`, `(n, k)`, `(S, n, k)`, `(k, d)`, `(n, d)`. For each of the `k` code numbers there is a mean $\mu$ and the natural log of the variance, $\ell = \log \sigma^2$. `eps` holds noise drawn in advance (mean 0 and variance 1, one draw per code number). Draw `s` of the code of photo `i` is

$$z_{sij} = \mu_{ij} + \sigma_{ij} \cdot \epsilon_{sij}$$

$\sigma$ is the standard deviation (the **spread**), the square root of the variance.

The loss of photo `i` is the **mean over the `S` draws** of

$$L(z) = \frac{1}{2} \sum_{p=1}^{d} \left( \sum_{j=1}^{k} z_j A_{jp} - x_p \right)^2$$

where `x` is row `i` of `X` and `A` holds fixed decoder weights. The starter's `loss_slope(z, A, X)` gives $\partial L / \partial z$, in the same shape, for codes of shape `(n, k)` or `(S, n, k)`.

**Return three arrays:**

- all codes `z`, `(S, n, k)`;
- the gradient of each photo's loss by its own $\mu$, `(n, k)`;
- the gradient by its own $\ell$, `(n, k)`.

The noise stays fixed when $\mu$ or $\ell$ moves. Do not average over the photos.
