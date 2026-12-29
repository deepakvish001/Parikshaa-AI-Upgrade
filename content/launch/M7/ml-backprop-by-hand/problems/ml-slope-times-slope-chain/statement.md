Run a chain of one-number operations on `x`, and find the slope of the output at every stage.

The number after step $i$ is $v_i$, with $v_0 = x$ and output $y = v_k$. A step has a name and a number `c` (0 where unused); $v$ is the number entering it:

- `add`: $v + c$
- `times`: $c \cdot v$
- `square`: $v^2$
- `relu`: $\max(0, v)$, slope 0 at exactly 0
- `sigmoid`: $\frac{1}{1 + e^{-v}}$
- `exp`: $e^v$

The **slope at stage $i$** is

$$g_i = \frac{\partial y}{\partial v_i}$$

**Write `chain_slopes(x, steps)`.** `steps` is a list of pairs `(name, c)`. **Return the output $y$ and the list** $g_0, g_1, \ldots, g_k$ (`k + 1` slopes, from input to output).
