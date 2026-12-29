Pass `x` through a chain of operations and return both the result and its derivative.

If $z$ enters a step, it gives:

- `add c`: $z + c$
- `scale c`: $c \cdot z$
- `power c`: $z^c$, `c` a whole number from 0 to 4, with $z^0 = 1$ for every $z$, also 0
- `exp`: $e^z$
- `log`: natural log of $z$
- `tanh`: $\tanh(z)$, with slope $1 - \tanh(z)^2$

**Write `line_value_slope(steps, x)`.** `steps` is a list of pairs `(name, c)` in order. For `exp`, `log`, `tanh`, `c` is 0 and means nothing. `x` is a `float64` array of shape `(m,)`; each entry goes through on its own.

**Return two arrays of shape `(m,)`:** the results $y$ and the slopes $\frac{dy}{dx}$. With no steps, $y = x$ and the slope is 1. Do not change `x`.
