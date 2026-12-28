A police recruitment ground wants the chance that a candidate passes the running test. Each of the `n` candidates has `d` clues and a result $y_i$, 1 for a pass and 0 for a fail. Put a 1 in front of the clues, so that $a_i = (1, x_{i1}, \dots, x_{id})$, and let $v = (b, w_1, \dots, w_d)$ hold the base and the weights. Then

$$z_i = a_i \cdot v, \quad p_i = \frac{1}{1 + e^{-z_i}}, \quad J(v) = \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|v\|^2$$

Here $z_i$ is the score, $p_i$ the chance and $J$ the loss. The loss is a **sum** over the candidates, and the small penalty $\lambda$ (`lam`) is on **all** of $v$, the base too: $\|v\|^2$ is the sum of its squares.

Small steps downhill would take thousands of rounds. The ground has time for only `steps` rounds, so each round also looks at how the loss **bends**. One round does this:

1. Work out the slope $g$ and the bend $H$ at the present $v$:

$$g = \sum_{i} (p_i - y_i) \, a_i + \lambda v, \quad H = \sum_{i} p_i (1 - p_i) \, a_i a_i^\top + \lambda I$$

where $I$ is the identity matrix with $d + 1$ rows.

2. Find the jump $\delta$ with $H \delta = g$.
3. While $J(v - \delta) > J(v) + 0.000001$, halve the jump: $\delta$ becomes $\delta / 2$.
4. Replace $v$ by $v - \delta$.

The first $v$ is given: it is **last year's** model, and it can be very wrong and very sure of itself. Then $z_i$ is far from 0 for many candidates, and $p_i (1 - p_i)$ is as good as 0. Every result is still finite.

**Write `newton_passes(X, y, lam, start, steps)`.** `X` has shape `(n, d)` without the column of 1s, `y` has shape `(n,)`, and `start` has shape `(d + 1,)` with the base first. Return two arrays: the `steps` values of $J$ after each round, and the last $v$, shape `(d + 1,)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
