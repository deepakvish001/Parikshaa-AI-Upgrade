In a variational autoencoder some code numbers become useless. Compute the KL price of each of the `k` code numbers and label its state.

**Write `listen_to_code(mu, logvar, kl_line, var_line)`.** `mu` and `logvar` have shape `(n, k)`. For photo `i` and code number `j` the network gives a bell curve with mean $\mu_{ij}$ and variance $\sigma_{ij}^2$; `logvar` holds $\log \sigma^2$.

First bring every value of `logvar` into the range `-20` to `10`: what is below becomes `-20`, what is above becomes `10`.

The price is the Kullback-Leibler divergence (natural log) from the standard curve $N(0, 1)$, mean 0 and variance 1:

$$\text{KL}_{ij} = \mathbb{E}\left[ \log \frac{q_{ij}(z)}{p(z)} \right]$$

$q_{ij}$ is the photo's own curve, $p$ the standard one, and $z$ is drawn from $q_{ij}$. Use its exact closed form.

State of code number `j`:

- `0`, **silent**: the mean of $\text{KL}_{ij}$ over photos is less than `kl_line`.
- `1`, **stuck**: not silent, but the variance of $\mu_{ij}$ over photos (divide by `n`, `ddof = 0`) is less than `var_line`.
- `2`, **working**: all others.

**Return the mean KL of each code number, shape `(k,)`, and the states, shape `(k,)`.** Do not change the inputs.
