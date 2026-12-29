For Gaussian pairs joined by straight roads, measure how much the roads cross and what they cost, before and after one reflow round.

A spot goes from $X_0$ to $X_1$ in $\mathbb{R}^d$: $X_u = (1 - u) X_0 + u X_1$, $u$ from 0 to 1. $(X_0, X_1)$ is jointly Gaussian with means $m_0$, $m_1$, covariances $S_{00}$, $S_{11}$, and (not necessarily symmetric)

$$S_{01} = \mathbb{E}[(X_0 - m_0)(X_1 - m_1)^\top]$$

The driver's speed is $v(x, u) = \mathbb{E}[X_1 - X_0 \mid X_u = x]$.

$$\text{crossing} = \int_0^1 \mathbb{E}\,\|X_1 - X_0 - v(X_u, u)\|^2 \, du$$

$$\text{cost} = \mathbb{E}\,\|X_1 - X_0\|^2$$

**One round.** Each start $Z_0 = X_0$ is driven by $dZ/du = v(Z, u)$ from $u = 0$ to 1, landing at $Y$. Then $Z_1 = Y + r$, $r$ Gaussian with mean 0, covariance $q I$, independent of all else. Pairs $(Z_0, Z_1)$ replace the old ones, with new roads and their own average speed.

**Write `roads_before_after(m0, m1, S00, S11, S01, q, M, K)`. Return four numbers:** crossing and cost of $(X_0, X_1)$, then of $(Z_0, Z_1)$.

For identical digits (all else exact):

- both integrals use Simpson's rule with `M` equal intervals (`M` even);
- the drive uses classical Runge-Kutta of order 4 with `K` equal steps; $Y$ is where the rule lands, even if slightly off.

Do not change the inputs.
