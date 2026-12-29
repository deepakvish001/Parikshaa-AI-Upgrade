Fit ridge-penalised logistic regression with a few damped Newton rounds, starting from last year's weights.

Each of `n` candidates has `d` clues and a result $y_i$, 1 for pass and 0 for fail. Put a 1 in front of the clues, $a_i = (1, x_{i1}, \dots, x_{id})$, and let $v = (b, w_1, \dots, w_d)$. Then

$$z_i = a_i \cdot v, \quad p_i = \frac{1}{1 + e^{-z_i}}, \quad J(v) = \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|v\|^2$$

The loss $J$ is a **sum** over the candidates, and the penalty $\lambda$ (`lam`) is on **all** of $v$, the base too.

You have only `steps` rounds. One round:

1. Work out the slope and the bend at the present $v$, with $I$ the identity with $d + 1$ rows:

$$g = \sum_{i} (p_i - y_i) \, a_i + \lambda v, \quad H = \sum_{i} p_i (1 - p_i) \, a_i a_i^\top + \lambda I$$

2. Find the jump $\delta$ with $H \delta = g$.
3. While $J(v - \delta) > J(v) + 0.000001$, halve the jump: $\delta$ becomes $\delta / 2$.
4. Replace $v$ by $v - \delta$.

The first $v$ can be very wrong and very sure of itself, so $p_i (1 - p_i)$ can be as good as 0. Every result is still finite.

**Write `newton_passes(X, y, lam, start, steps)`.** `X` has shape `(n, d)` without the column of 1s, `y` shape `(n,)`, `start` shape `(d + 1,)` with the base first. **Return two arrays:** the `steps` values of $J$ after each round, and the last $v$, shape `(d + 1,)`. Do not change the inputs.
