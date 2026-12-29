Compute the yes/no output of one neuron with a step activation for many rows of readings.

First the score of a row is

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

where $x_j$ is a reading, $w_j$ its weight and $b$ the bias. Then the **step** activation gives `1` (open) when $z \ge 0$ and `0` (shut) when $z < 0$.

**Write `door_opens(X, w, b)`.** `X` has shape `(n, d)`, one row for each moment. `w` has shape `(d,)` and `b` is one number. All are whole numbers.

**Return** an array of shape `(n,)` with `1` or `0` for each moment, and how many times the door opened.
