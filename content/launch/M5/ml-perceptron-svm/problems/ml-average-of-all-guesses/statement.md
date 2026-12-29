Repair a lazy implementation of the **averaged perceptron** that tells sweet mangoes (`1`) from sour ones (`-1`).

For a mango with numbers $x$ and label $y$, the rule has weights $w$ and bias $b$, all 0 at the start. Mangoes are shown in row order, and the whole list `passes` times. For each:

- if $y\,(w \cdot x + b) \le 0$ it is a mistake: $w_{\text{new}} = w + y\,x$ and $b_{\text{new}} = b + y$;
- otherwise $w$ and $b$ stay.

Let $T = n \cdot \text{passes}$ be the number of times a mango is shown, and $w_s$, $b_s$ the values just after showing number $s$ was handled. The average rule is

$$\bar{w} = \frac{1}{T}\sum_{s=1}^{T} w_s, \qquad \bar{b} = \frac{1}{T}\sum_{s=1}^{T} b_s$$

All passes are always made, even when a pass has no mistake.

The starter's `average_rule(X, y, passes)` should return $\bar{w}$ and $\bar{b}$, keeping the sum lazily so most steps cost little. It runs without an error and is exactly right on some data, but wrong on most, and long training does not help.

**Repair `average_rule(X, y, passes)`.** `X` is an integer array of shape `(n, d)` and `y` has shape `(n,)`. You may change a line or write it anew. Do not change the inputs.
