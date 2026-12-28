The weights of a model are known, but the values that flow through a layer change with every input. Before we fix a ruler for them, we run a few **calibration batches** and watch. One odd value can spoil the ruler, so we compare three ways to choose its range from `lo` to `hi`:

1. **all-time**: `lo` is the smallest value of all batches, `hi` the largest.
2. **moving average**: start with the smallest and the largest value of the first batch. For every later batch, in order, mix in its own smallest and largest value: $\mathrm{lo} = m \cdot \mathrm{lo} + (1 - m) \cdot \min(\mathrm{batch})$ and $\mathrm{hi} = m \cdot \mathrm{hi} + (1 - m) \cdot \max(\mathrm{batch})$.
3. **percentile**: put the values of all batches together and sort them. `lo` is the `p`-th percentile and `hi` the `(100 - p)`-th. With $N$ values numbered from 0, the $q$-th percentile sits at place $(N - 1) \cdot q / 100$; between two places it lies on the straight line between their values (the default of `np.percentile`).

At the end, each of the three ranges is **widened to hold 0**: `lo` becomes the smaller of `lo` and 0, `hi` the larger of `hi` and 0. The scale for `b` bits is

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

or 1 if `lo` and `hi` are both 0. Then look at `unseen`, values that came later. A value is **cut off** if it is below `lo - 1e-9` or above `hi + 1e-9`, with the widened range.

**Write `three_ranges(batches, m, p, b, unseen)`.** `batches` is a 2-D float array with one batch in each row, `unseen` is a 1-D float array. Return a 3 by 4 array: one row for each way in the order above, with `lo`, `hi`, the scale and the share of unseen values cut off (from 0 to 1). Do not change the inputs.
