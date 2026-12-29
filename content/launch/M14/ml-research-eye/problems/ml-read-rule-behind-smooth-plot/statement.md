From a raw loss log and a few points read off the smoothed curve, find the smoothing rule and give more points.

**Write two functions**, the second using the first:

- `start_gaps(y, steps, points)`: for each start 0, 1, 2 the smallest gap over all factors, and the factor giving it.
- `read_plot(y, steps, points, asked)`: the three smallest gaps, the true start, true factor, and unrounded true curve values at rows `asked`.

`y` 1-D floats with `nan` (logger failed); row 1 has a loss. `steps`, `asked` are row numbers from 1; `points` has 3 decimals.

The curve is a running average $s$ with **factor** $w$. Each row with a loss does

$$s \leftarrow w \cdot s + (1 - w) \cdot y_k$$

A `nan` row is skipped: $s$ and the curve repeat. $c_k$ = losses in rows 1 to $k$. Starts:

- **0, zero.** $s = 0$ before row 1; curve is $s$.
- **1, corrected.** $s = 0$; curve is $s / (1 - w^{c_k})$.
- **2, first.** $s = y_1$ before row 1; curve is $s$.

$w$ is one of the 900 numbers `0.100, 0.101, ..., 0.999`. The **gap** of a rule is the largest absolute difference from the read points. The true rule has gap at most `0.0005` (rounding); all other 2700 rules at least `0.001`. Do not change the inputs.
