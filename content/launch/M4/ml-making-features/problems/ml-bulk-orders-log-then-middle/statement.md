Scale order quantities so that one giant order does not flatten the rest: squeeze with a signed log, then robust-scale using the **old** orders only. A table has one row per order and one column per item; a **negative** number means sacks came back.

First squeeze each number, big ones the most, keeping its sign. $\log$ is the natural log:

$$g(x) = \text{sign}(x) \cdot \log(1 + |x|)$$

Then for each column $j$ the squeezed **old** numbers give a middle and a width. $Q_p$ is their quantile:

$$z = \frac{g(x) - Q_{0.5}}{Q_{0.75} - Q_{0.25}}$$

For $Q_p$, sort the $n$ numbers and go to position $p \cdot (n - 1)$, counted from 0. Between two numbers, take the value on the straight line between them. If the width $Q_{0.75} - Q_{0.25}$ is 0, divide by 1 instead.

**Write `calm_orders(old, new)`.** `old` is an integer array of shape `(n, d)` and `new` one of shape `(m, d)`. **Return the float array** of shape `(m, d)` with $z$ for every cell of `new`. The new orders must not change any middle or width. Do not change the inputs.
