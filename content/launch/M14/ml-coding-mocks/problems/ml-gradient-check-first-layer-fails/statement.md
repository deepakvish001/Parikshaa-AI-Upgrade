**Interviewer:** "This small network does learn, but badly. I nudged each weight a little and compared the change of the loss with the slopes my code returns. For `w2` and `b2` they agree. For `w1` and `b1` they mostly do not. A few cases agree by luck. Please repair it."

This is the network. $X$ holds `n` rows of `d` inputs and $Y$ holds `n` rows of `m` targets.

$$Z = X W_1 + b_1, \quad H = \max(Z, 0), \quad P = H W_2 + b_2$$

The maximum is taken number by number, and $b_1$ and $b_2$ are added to every row. The loss is

$$L = \frac{1}{n} \sum_{i=1}^{n} \frac{1}{2} \|P_i - Y_i\|^2$$

A **slope** is $\partial L / \partial w$: how fast the loss changes when one number $w$ changes and all the others stay. Where a number of $Z$ is exactly 0, take the slope of $\max(z, 0)$ as 0.

**Repair `loss_and_slopes(x, y, w1, b1, w2, b2)`.** The shapes are `(n, d)`, `(n, m)`, `(d, h)`, `(h,)`, `(h, m)` and `(m,)`. Return the loss and the slopes for `w1`, `b1`, `w2` and `b2`, each with the shape of its own array. Do not change the inputs.

The starter holds the whole broken program. "The loss is right, and so are the last two slopes. There is more than one fault."
