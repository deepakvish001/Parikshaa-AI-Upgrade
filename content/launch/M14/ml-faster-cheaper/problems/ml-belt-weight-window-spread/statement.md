A sensor under the parcel belt writes one reading after another. Its counter was never set back to zero, so the readings can be around `1000000` while they differ by less than a hundred. The team asks about many stretches of this long list.

For a stretch from position `a` to position `b`, **both included**, with $k = b - a + 1$ readings:

$$\text{mean} = \frac{1}{k} \sum_{i=a}^{b} x_i \qquad \text{var} = \frac{1}{k} \sum_{i=a}^{b} (x_i - \text{mean})^2$$

Here $x_i$ is the reading at position $i$, and positions are counted from `0`. Note that the variance is divided by $k$, not by $k - 1$, so one reading alone has variance `0`.

**Write `window_stats(x, a, b)`.** `x` is a 1-D float array of `n` readings; `a` and `b` are 1-D integer arrays of length `q`. Return two float arrays of length `q`: the mean and the variance of every stretch. Do not change the inputs.

There can be 150000 readings and 30000 stretches, and a stretch may cover almost the whole list. Adding up every stretch on its own is too slow, even with NumPy.

The program around your function reads the cases and prints the results.
