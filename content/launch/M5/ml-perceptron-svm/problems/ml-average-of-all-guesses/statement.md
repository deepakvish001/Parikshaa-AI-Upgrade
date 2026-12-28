**Find the bug.** A fruit seller learns to tell sweet mangoes (`1`) from sour ones (`-1`) by a few whole numbers of each mango. Let $x$ be the numbers of one mango and $y$ its label. A rule has weights $w$, one for each number, and a bias $b$, all 0 at the start; $w \cdot x$ is the sum of weight times number. The mangoes are shown in the order of the rows, and the whole list is shown `passes` times. For each shown mango:

- if $y\,(w \cdot x + b) \le 0$ the guess is a mistake, and then $w_{\text{new}} = w + y\,x$ and $b_{\text{new}} = b + y$;
- otherwise $w$ and $b$ stay as they are.

The last weights depend too much on the last few mangoes. So the seller wants the **average rule**. Let $T = n \cdot \text{passes}$ be the number of times a mango is shown, and let $w_s$ and $b_s$ be the weights and the bias just after mango number $s$ was shown and handled. Then

$$\bar{w} = \frac{1}{T}\sum_{s=1}^{T} w_s, \qquad \bar{b} = \frac{1}{T}\sum_{s=1}^{T} b_s$$

All passes are always made, even when a pass has no mistake.

The function `average_rule(X, y, passes)` in the starter should return $\bar{w}$ and $\bar{b}$. It keeps the sum in a lazy way, so that most steps cost little. It runs without an error, and for some boxes of mangoes its answer is exactly right. For most boxes it is wrong, and long training makes it no better.

**Repair `average_rule(X, y, passes)`.** `X` is an integer array of shape `(n, d)` and `y` has shape `(n,)`. You may change a line or write it anew. Do not change the inputs.
