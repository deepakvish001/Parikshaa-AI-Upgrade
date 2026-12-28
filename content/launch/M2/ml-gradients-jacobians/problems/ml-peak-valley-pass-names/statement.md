A survey team near Munnar has marked $k$ points of a landscape with $d$ directions. At every point they measured the gradient $g$ (the $d$ first slopes) and the Hessian $H$ (the $d \times d$ table of second derivatives). They want one word for each point.

The measured tables have small faults, so $H_{ij}$ and $H_{ji}$ may differ. Always work with the table $S$ that has the average of both at each place:

$$S_{ij} = \frac{H_{ij} + H_{ji}}{2}$$

The **eigenvalues** of $S$ are $d$ numbers. They say how strongly the land bends along the $d$ own directions of the table: a positive one bends up, a negative one bends down. A number counts as zero when its size is at most $10^{-6}$. Use the first rule that fits:

1. `moving`: some number of $g$ is not zero, so the point is on a slope.
2. `valley`: every eigenvalue is positive.
3. `peak`: every eigenvalue is negative.
4. `pass`: at least one is positive and at least one is negative.
5. `flat`: anything else, so these numbers alone cannot decide.

**Write `name_points(G, H)`.** `G` has shape `(k, d)` and `H` has shape `(k, d, d)`. Return a list of $k$ words, an array with the smallest eigenvalue of each point's $S$, and an array with the largest. The two numbers are wanted for `moving` points too. Do not change the inputs.
