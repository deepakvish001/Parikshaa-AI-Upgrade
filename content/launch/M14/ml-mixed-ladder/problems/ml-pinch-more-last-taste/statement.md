Evaluate a list of operations and compute how the last result changes with each input (backpropagation).

**Write `pinch_effect(x, steps)`.** `x` is a 1-D float array of `n` inputs `x[0]` to `x[n-1]`: results `0` to `n - 1`. `steps` is a list of tuples `(op, a, b)`; each makes a new result (numbered `n`, `n + 1`, …) from earlier results `a` and `b`. A result may be used many times or never.

- `add`: `a` + `b`
- `mul`: `a` × `b`
- `max`: the larger of the two
- `tanh`: $\tanh$ of `a` (`b` repeats `a`, means nothing)

With last result $r$:

$$\text{pull}_i = \frac{\partial r}{\partial x_i}$$

When `max` compares two equal results, the derivative goes through `a` only.

**Return the last result and an array of the `n` pulls.** Do not change the inputs.
