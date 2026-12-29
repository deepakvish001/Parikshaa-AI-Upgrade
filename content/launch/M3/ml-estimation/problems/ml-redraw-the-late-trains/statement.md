Bootstrap the median of the delays and return its standard deviation and percentile interval.

`n` delays; each redraw picks `n` places with repeats, `b` times. Use **exactly** this call for the places:

`np.random.default_rng(seed).integers(0, n, size=(b, n))`

Row `r` holds the `n` places (from 0) of redraw `r`.

**Write `redraw_median(late, b, seed, level)`.** `late` is a 1-D float array of length `n`.

**Return four numbers:**

1. the median of `late`;
2. the standard deviation of the `b` redrawn medians, divisor `b - 1`;
3. and 4. the low and high ends of the middle `level` percent of the medians.

With an even count a median is the mean of the two middle values. Sort the medians $m_0 \le \dots \le m_{b-1}$; the ends are at shares $q = \frac{100 - \text{level}}{200}$ and $1 - q$. Share $q$ sits at place $h = q \cdot (b - 1)$; if $h$ is not whole, interpolate linearly. Do not change the inputs.
