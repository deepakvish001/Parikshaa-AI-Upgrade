A wedding cook writes a recipe as a list of small steps. It starts with `n` raw amounts, `x[0]` to `x[n-1]`, which are results number `0` to `n - 1`. Every step makes one new result, numbered `n`, `n + 1` and so on, from results that are already there. A result may be used many times, or never.

A step is `(op, a, b)`, where `a` and `b` are result numbers:

- `add`: result `a` plus result `b`
- `mul`: result `a` times result `b`
- `max`: the larger of the two
- `tanh`: $\tanh$ of result `a` (here `b` only repeats `a` and means nothing)

The cook asks: if I add a tiny pinch to one raw amount and leave the others alone, how far does the **last** result $r$ move for each unit of the pinch? For raw amount $x_i$ this is

$$\text{pull}_i = \frac{\partial r}{\partial x_i}$$

When a `max` compares two equal results, the pinch passes through result `a` only.

**Write `pinch_effect(x, steps)`.** `x` is a 1-D float array and `steps` a list of tuples. Return the last result and an array with the `n` pulls. Do not change the inputs.

The program around your function reads the cases and prints the results.
