Compute the hinge loss of a set of scores, plain or squared, and its slopes.

**Write `margin_bill(score, side, margin, squared)`.**

- `score`: float array of shape `(n,)`, the model's score $s$ for each team.
- `side`: float array of shape `(n,)`, the truth $y$: `1` or `-1`.
- `margin`: a number $m$.
- `squared`: `True` or `False`.

Each row has a gap:

$$g_i = m - y_i \cdot s_i$$

A row with $g_i > 0$ **pays**: $g_i$ in the plain form, $g_i^2$ in the squared form. A row with $g_i \le 0$ pays nothing. The loss is the mean over all `n` rows, including those that pay nothing.

**Return** three things:

- the mean loss
- the number of rows that pay
- an array of shape `(n,)` with the slope of the mean loss for each score, $\partial\,\text{mean} / \partial\,s_i$

A row that pays nothing has slope 0, and so has a row exactly at the margin. Do not change the inputs.
