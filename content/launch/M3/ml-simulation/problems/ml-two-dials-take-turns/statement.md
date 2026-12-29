Run Gibbs sampling from a Gaussian given by its precision matrix and return the sample mean and covariance.

The target is

$$p(x) \propto \exp\left(-\frac{1}{2} (x - \mu)^\top L \, (x - \mu)\right)$$

where $L$ is a symmetric positive definite `d × d` matrix, the inverse covariance.

`c` chains each run their own vector. In one **round** a chain updates coordinate 0, then 1, up to `d - 1`: the new $x_j$ is drawn from its normal **conditional** on all other coordinates at this moment (those updated this round at their new values). Work out mean $m$ and sd $\sigma$ from $\mu$, $L$; the draw is $m + \sigma z$ with $z$ from the input.

**Write `turn_dials(mu, L, x, z, skip)`.**

- `mu` `(d,)`, `L` `(d, d)`;
- `x` `(c, d)`: starting point of chain `r` in row `r`;
- `z` `(T, c, d)`: `z[i, r, j]` for round `i`, chain `r`, coordinate `j`;
- the first `skip` rounds run but are not counted.

After every counted round record each chain: $N = c \cdot (T - \text{skip})$ points.

**Return their mean `(d,)` and covariance `(d, d)`, divided by $N$.** Do not change the inputs.
