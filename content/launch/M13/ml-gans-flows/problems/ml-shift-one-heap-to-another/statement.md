Compute the Wasserstein distances $W_1$ and $W_2$ between two weighted sets of points on a line.

**Write `shift_cost(x, a, y, b)`.** Heap $i$ is at position $x_i$ (`x`, `(n,)`) with weight $a_i$ (`a`). The target has weight $b_j$ (`b`) at $y_j$ (`y`, `(m,)`). Only **shares** matter: first divide each side by its own total, so both weigh 1.

A plan $T_{ij} \ge 0$ says how much goes from $x_i$ to $y_j$:

$$\sum_{j} T_{ij} = \frac{a_i}{\sum a}, \qquad \sum_{i} T_{ij} = \frac{b_j}{\sum b}$$

Find the least cost under two prices:

$$W_1 = \min_{T} \sum_{i,j} T_{ij} \, |x_i - y_j|, \qquad W_2 = \sqrt{\min_{T} \sum_{i,j} T_{ij} \, (x_i - y_j)^2}$$

Positions are floats in any order, and the same position may appear several times. Weights are whole numbers; a weight may be 0, but each side has a total above 0.

**Return $W_1$ and $W_2$.** Do not change the inputs.
