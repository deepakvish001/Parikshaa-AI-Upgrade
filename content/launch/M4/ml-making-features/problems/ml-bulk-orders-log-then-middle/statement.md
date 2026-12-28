A kirana depot in Nagpur keeps its orders in a table: one row per order, one column per item, sacks in each cell. A **negative** number means that sacks came back. Most orders are small, but a wedding cook may ask for a thousand times more, and then all the usual orders look the same.

The depot repairs every column in two steps. First each number is squeezed, big ones the most, and its sign stays. Here $\log$ is the natural log:

$$g(x) = \text{sign}(x) \cdot \log(1 + |x|)$$

Then the squeezed numbers of the **old** orders give a middle and a width for each column $j$. $Q_p$ is the quantile of the squeezed old numbers of that column:

$$z = \frac{g(x) - Q_{0.5}}{Q_{0.75} - Q_{0.25}}$$

For $Q_p$, sort the $n$ numbers and go to position $p \cdot (n - 1)$, counted from 0. If it falls between two numbers, take the value on the straight line between them. If the width $Q_{0.75} - Q_{0.25}$ is 0, divide by 1 instead.

**Write `calm_orders(old, new)`.** `old` is an integer array of shape `(n, d)` and `new` one of shape `(m, d)`. Return the float array of shape `(m, d)` with $z$ for every cell of `new`. The new orders must not change any middle or width. Do not change the inputs.

The program around your function reads the cases and prints the results.
