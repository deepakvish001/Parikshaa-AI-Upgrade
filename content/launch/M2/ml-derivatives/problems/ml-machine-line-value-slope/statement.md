Some small machines stand in a line. A number `x` goes into the first one, its result goes into the second, and so on. The last result is the answer $y$.

If $z$ is the number that enters a machine, the machine gives:

- `add c`: $z + c$
- `scale c`: $c \cdot z$
- `power c`: $z^c$, where `c` is a whole number from 0 to 4, and $z^0 = 1$ for every $z$, also for 0
- `exp`: $e^z$
- `log`: the natural logarithm of $z$ (base $e$)
- `tanh`: $\tanh(z)$, whose slope at $z$ is $1 - \tanh(z)^2$

**Write `line_value_slope(steps, x)`.** `steps` is a list of pairs `(name, c)` in the order of the line. For `exp`, `log` and `tanh` the number `c` is 0 and means nothing. `x` is a `float64` array of shape `(m,)`; each entry goes through the line on its own.

Return two arrays of shape `(m,)`: the answers $y$, and the slopes $\frac{dy}{dx}$, which say how fast the last result changes when the first number changes. With no machines at all, $y = x$ and the slope is 1. Do not change `x`.
