A student noted how late `n` trains came. The middle value of the list is easy to find, but how far could it move with another set of trains? She has no other set, so she redraws from her own: `n` picks from the list, each pick free to be any of the `n` places, so a train may come twice or not at all. She does this `b` times and takes the median of every redraw.

So that all answers agree, the places must come from **exactly** this call:

`np.random.default_rng(seed).integers(0, n, size=(b, n))`

Row `r` of it holds the `n` places (from 0) of redraw `r`.

**Write `redraw_median(late, b, seed, level)`.** `late` is a 1-D float array of length `n`. Return four numbers:

1. the median of `late` itself;
2. the standard deviation of the `b` redrawn medians, with divisor `b - 1`;
3. and 4. the low and high end of the range that keeps the middle `level` percent of the redrawn medians.

With an even count, a median is the mean of the two middle values. For the range, sort the redrawn medians as $m_0 \le m_1 \le \dots \le m_{b-1}$. The ends are the values at the shares $q = \frac{100 - \text{level}}{200}$ and $1 - q$. The value at share $q$ sits at place $h = q \cdot (b - 1)$; when $h$ is not whole, go in a straight line between its two neighbours. Do not change the inputs.
