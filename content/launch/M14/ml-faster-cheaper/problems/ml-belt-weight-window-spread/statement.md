Answer many queries for the mean and variance of a stretch of a long list of readings.

**Write `window_stats(x, a, b)`.** `x` is a 1-D float array of `n` readings; `a`, `b` are 1-D integer arrays of length `q`. Stretch from position `a` to `b`, **both included**, with $k = b - a + 1$ readings (positions from `0`):

$$\text{mean} = \frac{1}{k} \sum_{i=a}^{b} x_i \qquad \text{var} = \frac{1}{k} \sum_{i=a}^{b} (x_i - \text{mean})^2$$

The variance divides by $k$, not $k - 1$, so a single reading has variance `0`.

Readings can be around `1000000` while differing by less than a hundred.

**Return two float arrays of length `q`**: the mean and the variance of every stretch. Do not change the inputs.

There can be 150000 readings and 30000 stretches, and a stretch may cover almost the whole list. Summing each stretch on its own is too slow, even with NumPy.
