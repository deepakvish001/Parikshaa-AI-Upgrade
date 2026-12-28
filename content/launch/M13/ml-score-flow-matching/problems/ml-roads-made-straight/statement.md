Every spot of ink in a faded print starts at a place $X_0 \in \mathbb{R}^d$ and must reach its partner place $X_1 \in \mathbb{R}^d$ in the new print. It travels a straight road at steady speed, for time $u$ from 0 to 1:

$$X_u = (1 - u) X_0 + u X_1$$

The pair $(X_0, X_1)$ is jointly Gaussian. The means are $m_0$ and $m_1$, the covariances are $S_{00}$ and $S_{11}$, and

$$S_{01} = \mathbb{E}[(X_0 - m_0)(X_1 - m_1)^\top]$$

where a row stands for a coordinate of $X_0$. $S_{01}$ need not be symmetric.

Roads cross. A driver who knows only the time $u$ and the place $x$, not the partner, can use nothing better than the average speed there:

$$v(x, u) = \mathbb{E}[X_1 - X_0 \mid X_u = x]$$

Two numbers describe a set of pairs. The **crossing** is how much the true speeds differ from the driver's, and the **cost** is the mean squared road length:

$$\text{crossing} = \int_0^1 \mathbb{E}\,\|X_1 - X_0 - v(X_u, u)\|^2 \, du$$

$$\text{cost} = \mathbb{E}\,\|X_1 - X_0\|^2$$

**One round of repair.** Every start $Z_0 = X_0$ is driven by the driver's speed, $dZ/du = v(Z, u)$, from $u = 0$ to $u = 1$, and lands at $Y$. The new print adds fresh grain: $Z_1 = Y + r$, where $r$ is Gaussian with mean 0 and covariance $q I$, and does not depend on anything else. The pairs $(Z_0, Z_1)$ replace the old ones, with new straight roads and a new average speed of their own.

**Write `roads_before_after(m0, m1, S00, S11, S01, q, M, K)`.** Return four numbers: crossing and cost of the pairs $(X_0, X_1)$, then crossing and cost of the pairs $(Z_0, Z_1)$.

Two things are done in steps, so that everyone gets the same digits; all else is exact.

- Both integrals use Simpson's rule with `M` equal intervals; `M` is even.
- The drive uses the classical Runge-Kutta rule of order 4 with `K` equal steps. $Y$ is the place where this rule lands, also when it is a little off.

Do not change the inputs.
