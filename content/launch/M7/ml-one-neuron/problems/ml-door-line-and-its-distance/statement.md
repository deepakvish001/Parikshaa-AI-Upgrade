For each point, find its signed distance from a neuron's decision line and the nearest point on that line.

The neuron's score for a point $x = (x_1, \dots, x_d)$ is

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

with weights $w_j$ and bias $b$. All points with $z = 0$ form the **line** (with more than two readings it is a flat surface, still called the line).

- The **nearest point** is the point of the line with the smallest straight (Euclidean) distance from $x$.
- The **signed distance** is that distance, plus when $z > 0$, minus when $z < 0$, and 0 on the line.

**Write `line_distance(X, w, b)`.** `X` is a float array of shape `(n, d)`, one point per row, `w` has shape `(d,)` and `b` is a float.

**Return** the signed distances, shape `(n,)`, and the nearest points, shape `(n, d)`. If **all weights are 0** there is no line: every distance is 0 and the nearest point of $x$ is $x$ itself. Do not change `X` or `w`.
