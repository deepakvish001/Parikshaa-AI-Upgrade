A relay race has `n` legs. Before each leg a small model guesses how many minutes are left until the end of the race:

$$g_i = a \cdot \tanh(w x_i + b)$$

Here $x_i$ is one number about the team at that moment. To train the model the coach compares $g_i$ with a **target**: the minutes $m_i$ of this leg plus the model's own guess before the next leg. After the last leg nothing is left.

$$y_i = m_i + g_{i+1} \quad (i < n), \qquad y_n = m_n, \qquad \text{loss} = \frac{1}{n} \sum_{i=1}^{n} (g_i - y_i)^2$$

The guess $g_i$ must learn from the target, but **the target must not learn**: as a target, $g_{i+1}$ counts as a plain number, although it is made from the same `a`, `w` and `b`. In its own place $i+1$ it still learns like every other guess.

The starter gives the engine. An `Entry` holds a `value` and a `slope` and remembers how it was made; `+` and `*` take another `Entry` or a plain number, `**` takes a plain number, and there is `.tanh()`. `loss.settle()` adds the slope of the loss into every entry that the loss was made from.

**Write two things.**

1. The method `cut()`: it returns a **new** `Entry` with the same value that remembers nothing about how it was made. The old entry stays as it was.
2. `coach_loss(xs, minutes, a, w, b)`: `xs` and `minutes` are lists of numbers, `a`, `w` and `b` are entries. Return the loss as an `Entry`.

The program around your code calls `settle()` on your loss and prints the loss and the slopes of `a`, `w` and `b`.
