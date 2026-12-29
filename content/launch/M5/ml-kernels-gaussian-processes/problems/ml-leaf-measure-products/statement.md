Find the columns $\phi(x)$ whose plain dot product equals a degree-2 polynomial kernel. Two leaves $x$ and $z$, each with `d` measures, are compared by

$$k(x, z) = (x \cdot z + c)^2$$

where $x \cdot z = \sum_{i} x_i z_i$ and $c \ge 0$ is given. For **every** pair of leaves you need

$$\phi(x) \cdot \phi(z) = (x \cdot z + c)^2$$

Work out the columns on paper. They stand in this order:

1. one column for each square $x_i^2$, with $i$ from 1 to `d`;
2. one column for each product $x_i x_j$ with $i < j$: first all pairs with $i = 1$ and $j$ rising, then $i = 2$, and so on;
3. one column for each plain measure $x_i$, with $i$ from 1 to `d`;
4. one last column that is the same for every leaf.

Each column in parts 1 to 3 is multiplied by a fixed number, zero or more, that you must find. The last column is also zero or more.

**Write `leaf_columns(X, c)`.** `X` is a float array of shape `(n, d)`, one leaf a row. **Return the array of new columns**, one leaf a row. Do not change `X`.
