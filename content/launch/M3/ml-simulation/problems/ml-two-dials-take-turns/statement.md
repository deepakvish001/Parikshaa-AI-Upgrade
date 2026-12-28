An old radio has `d` dials. A setting of all dials is a vector $x$. The settings that receive a clear message are spread with a density in proportion to

$$p(x) \propto \exp\left(-\frac{1}{2} (x - \mu)^\top L \, (x - \mu)\right)$$

Here $\mu$ is the best setting and $L$ is the **link table**, a symmetric positive definite `d × d` matrix. It is the inverse of the covariance matrix.

`c` robots each have their own radio. They turn the dials to wander through the clear settings. In one **round** a robot turns dial 0, then dial 1, and so on up to dial `d - 1`. When it turns dial $j$, the new value is a draw from the distribution of $x_j$ **given where all the other dials of that radio stand at this very moment**. Dials already turned in this round stand at their new values.

That distribution is a normal one, with some mean $m$ and some standard deviation $\sigma$. Work both out from $\mu$ and $L$. The draw is then $m + \sigma z$, with $z$ from the input.

**Write `turn_dials(mu, L, x, z, skip)`.**

- `mu` has shape `(d,)`, `L` has shape `(d, d)`.
- `x` has shape `(c, d)`: row `r` is the starting setting of robot `r`.
- `z` has shape `(T, c, d)`: `z[i, r, j]` is the number for round `i`, robot `r`, dial `j`.
- The first `skip` rounds are played but not counted, because the start may be a bad one.

After every counted round note the setting of every robot. That gives $N = c \cdot (T - \text{skip})$ settings. Return their mean, shape `(d,)`, and their covariance matrix around that mean, shape `(d, d)`, **divided by $N$**. Do not change the inputs.
