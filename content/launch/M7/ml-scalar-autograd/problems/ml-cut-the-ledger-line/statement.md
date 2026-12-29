Add a `cut()` method to a small autograd engine, and use it in a loss whose target must not get a slope.

A model guesses the time left before each of `n` legs of a race:

$$g_i = a \cdot \tanh(w x_i + b)$$

Here $x_i$ is one number for that leg. The target is the minutes $m_i$ of this leg plus the model's own next guess:

$$y_i = m_i + g_{i+1} \quad (i < n), \qquad y_n = m_n, \qquad \text{loss} = \frac{1}{n} \sum_{i=1}^{n} (g_i - y_i)^2$$

The guess $g_i$ learns from the target, but **the target must not learn**: as a target, $g_{i+1}$ counts as a plain number, although it is made from the same `a`, `w` and `b`. In its own place $i+1$ it still learns like every other guess.

The starter gives the engine. An `Entry` holds a `value` and a `slope` and remembers how it was made. `+` and `*` take another `Entry` or a plain number, `**` takes a plain number, and there is `.tanh()`. `loss.settle()` adds the slope of the loss into every entry the loss was made from.

**Write two things.**

1. The method `cut()`: return a **new** `Entry` with the same value that remembers nothing about how it was made. The old entry stays as it was.
2. `coach_loss(xs, minutes, a, w, b)`: `xs` and `minutes` are lists of numbers, `a`, `w` and `b` are entries. Return the loss as an `Entry`.
