A model gives each school team a score $s$. A score above 0 means "will reach the relay final", below 0 means "will not". The truth is the **side** $y$: `1` for a team that reached the final, `-1` for one that did not. So $y \cdot s$ is positive when the model is right, and it grows as the model gets more sure.

This loss wants more than the right side. It wants to be right by at least a **margin** $m$. What is missing to the margin is the gap:

$$g_i = m - y_i \cdot s_i$$

A row with $g_i > 0$ **pays**: $g_i$ in the plain form, $g_i^2$ in the squared form. A row with $g_i \le 0$ pays nothing. The loss is the mean over all `n` rows, also those that pay nothing.

**Write `margin_bill(score, side, margin, squared)`.** `score` and `side` are float arrays of shape `(n,)`, `margin` is a number and `squared` is `True` or `False`. Return three things:

- the mean loss
- the number of rows that pay
- an array of shape `(n,)` with the slope of the mean loss for each score, $\partial\,\text{mean} / \partial\,s_i$

A row that pays nothing has slope 0, and so has a row exactly at the margin. Do not change the inputs.

The program around your function reads the cases and prints the results.
