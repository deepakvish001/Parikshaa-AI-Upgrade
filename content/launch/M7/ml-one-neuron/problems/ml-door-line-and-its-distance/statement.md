A temple gate in Madurai opens by one neuron. Its score for the readings $x = (x_1, \dots, x_d)$ is

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

where $w_j$ is the weight of reading $j$ and $b$ is the bias. The gate opens when $z \ge 0$. So all the points with $z = 0$ form the border between open and shut. With two readings this border is a straight **line** on a map of the readings. With more readings it is a flat surface, and we call it the line all the same.

Kavin wants to know, for each point, how safe the decision is:

- the **nearest point**: the point of the line that has the smallest straight distance from $x$;
- the **signed distance**: that smallest distance, with a plus sign when $z > 0$ and a minus sign when $z < 0$. It is 0 on the line.

The distance of two points is the usual one, the square root of the sum of the squared differences of their coordinates.

**Write `line_distance(X, w, b)`.** `X` is a float array with shape `(n, d)`, one row for each point, `w` has shape `(d,)` and `b` is a float. Return two arrays: the signed distances with shape `(n,)` and the nearest points with shape `(n, d)`. If **all weights are 0** there is no line: then every distance is 0 and the nearest point of $x$ is $x$ itself. Do not change `X` or `w`.

The program around your function reads the cases and prints the results.
