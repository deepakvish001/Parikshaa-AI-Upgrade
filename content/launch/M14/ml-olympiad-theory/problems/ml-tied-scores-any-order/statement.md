When many items share a score, average precision depends on the random order within ties. Compute its exact mean and standard deviation.

**Write `tied_precision(size, hits)`.** Both are 1-D int64 arrays, one entry per tie group, best score first: group `g` has `size[g]` players, `hits[g]` of them **hits**. Every order within a group is equally likely; groups are shuffled independently.

For one order let $h_i = 1$ if place $i$ holds a hit, else 0, and $R$ the number of hits:

$$\text{AP} = \frac{100}{R} \sum_{i=1}^{n} h_i \cdot \frac{h_1 + h_2 + \dots + h_i}{i}$$

**Return the exact mean of AP over all orders and its exact standard deviation** (root of the mean squared distance from the mean; no `n - 1`). With no hit at all, return `0, 0`. Do not change the inputs.

Sampling random orders is not exact enough.
