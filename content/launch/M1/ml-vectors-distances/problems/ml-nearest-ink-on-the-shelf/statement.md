For every dot, find the closest ink by straight-line distance.

Inks and photo dots are measured in the same `d` channels, whole numbers from 0 to 255. For a dot $q$ and an ink $x$, with $j$ over the channels:

$$\text{dist}(q, x) = \sqrt{\sum_{j} (q_j - x_j)^2}$$

**Write `closest_ink(inks, dots)`.** `inks` has shape `(k, d)` and `dots` `(q, d)`, both of type `uint8`.

**Return two 1-D arrays of length `q`:** the row number of each dot's closest ink (from 0) and the distance to it. If several inks are equally close, take the **smallest** row number.

- Do not change the inputs; otherwise the program prints `the inputs were changed` and the answer is wrong.
- A plain Python loop over every dot, ink and channel is too slow.
- A float array of all differences, `q` by `k` by `d`, can need more than 1 GB; the judge gives 512 MB.

The surrounding program reads the cases and prints the results.
