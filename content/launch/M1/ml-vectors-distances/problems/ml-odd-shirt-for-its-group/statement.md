Find the shirt that is furthest from its size's centre, using a given inverse covariance matrix.

A tailor measures `d` things per shirt. A given table $M$ (`d` × `d`, the inverse of the covariance matrix) knows which measures grow together. For a shirt with measures $x$ whose size has centre $c$, the **oddness** is

$$\text{odd}(x) = \sqrt{\sum_{i} \sum_{j} (x_i - c_i) \cdot M_{ij} \cdot (x_j - c_j)}$$

with $i$, $j$ over the measures. If $M$ is the identity, this is the plain distance.

**Write `odd_shirt(shirts, size, centres, m)`.** `shirts` has shape `(n, d)`. `size` is a 1-D integer array: shirt `r` belongs to size `size[r]`, whose centre is that row of `centres`, shape `(g, d)`. `m` is $M$, shape `(d, d)`, the same for all sizes.

**Return the row number of the oddest shirt (from 0) and the 1-D array of all `n` oddness values.** Values within `0.000000001` of the largest count as equal: take the **smallest** row number.

- Do not change the inputs; otherwise the program prints `the inputs were changed` and the answer is wrong.
- `n` can be 20000: an `n` × `n` table needs more than 3 GB, and the judge gives 256 MB.

The surrounding program reads the cases and prints the results.
