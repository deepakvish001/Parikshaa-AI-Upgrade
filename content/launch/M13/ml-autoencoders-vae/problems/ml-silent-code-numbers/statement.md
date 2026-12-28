A network describes each photo by `k` code numbers. For photo `i` and code number `j` it does not give one value but a bell curve with mean $\mu_{ij}$ and variance $\sigma_{ij}^2$. During training it pays a price for every bell curve that differs from the standard one, $N(0, 1)$, with mean 0 and variance 1. The price is the Kullback-Leibler divergence, with the natural logarithm:

$$\text{KL}_{ij} = \mathbb{E}\left[ \log \frac{q_{ij}(z)}{p(z)} \right]$$

Here $q_{ij}$ is the density of the photo's own bell curve, $p$ is the density of the standard one, and $z$ is drawn from $q_{ij}$. For two bell curves this mean has an exact value with no sum or integral left.

A lazy network makes some code numbers useless. For every code number `j` decide its state from the batch:

- `0`, **silent**: the mean of $\text{KL}_{ij}$ over the photos is less than `kl_line`. The curve is the standard one whatever the photo is.
- `1`, **stuck**: it is not silent, but the variance of $\mu_{ij}$ over the photos is less than `var_line`. A price is paid, but the curve sits at the same place for every photo. This variance divides by `n` (`ddof = 0`).
- `2`, **working**: all the others.

**Write `listen_to_code(mu, logvar, kl_line, var_line)`.** `mu` and `logvar` have shape `(n, k)`, and `logvar` holds $\log \sigma^2$. Early in training it can be wild, so first bring every value of `logvar` into the range from `-20` to `10`: what is below becomes `-20`, what is above becomes `10`. Return the mean KL of each code number, shape `(k,)`, and the states, shape `(k,)`. Do not change the inputs.
