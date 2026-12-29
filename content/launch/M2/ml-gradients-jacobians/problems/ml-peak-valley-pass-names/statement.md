From the gradient and Hessian at each of `k` points, name the point and give its extreme eigenvalues.

Each point has a gradient $g$ (`d` first slopes) and a Hessian $H$ (`d` × `d`). $H_{ij}$ and $H_{ji}$ may differ, so always use

$$S_{ij} = \frac{H_{ij} + H_{ji}}{2}$$

The **eigenvalues** of $S$ say how the land bends: positive up, negative down. A number counts as zero when its size is at most $10^{-6}$. Use the first rule that fits:

1. `moving`: some entry of $g$ is not zero.
2. `valley`: every eigenvalue is positive.
3. `peak`: every eigenvalue is negative.
4. `pass`: at least one positive and at least one negative.
5. `flat`: anything else.

**Write `name_points(G, H)`.** `G` has shape `(k, d)`, `H` `(k, d, d)`.

**Return a list of $k$ words, an array of the smallest eigenvalue of each point's $S$, and an array of the largest.** Give both numbers for `moving` points too. Do not change the inputs.
