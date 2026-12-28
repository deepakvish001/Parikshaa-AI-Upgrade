Every farm in a district went down every tree of a forest, and the office wrote down the leaf in which it landed. Two farms that keep landing in the same leaf are alike in the eyes of the forest. The **closeness** of farms $i$ and $k$ is the share of the $B$ trees in which they share a leaf. With $\text{leaf}_{ib}$ the leaf of farm $i$ in tree $b$, and $[\ldots]$ worth 1 when the statement inside is true and 0 when not:

$$p_{ik} = \frac{1}{B} \sum_{b=1}^{B} [\text{leaf}_{ib} = \text{leaf}_{kb}]$$

Leaf numbers belong to their tree: leaf 7 of one tree has nothing to do with leaf 7 of another.

Some readings, like soil acid or water depth, are missing. A missing reading of farm $i$ in column $j$ is filled with the mean of the known readings of that column, weighted by closeness. With $K_j$ the farms whose reading in column $j$ is known,

$$\hat{x}_{ij} = \frac{\sum_{k \in K_j} p_{ik}\, x_{kj}}{\sum_{k \in K_j} p_{ik}}$$

If farm $i$ never shares a leaf with a farm of $K_j$, use the plain mean of the known readings of the column. If the column has no known reading at all, use 0. Every gap is filled from the readings that were known at the start, never from another filled value.

**Write `fill_gaps(leaves, X)`.** `leaves` has shape `(n, B)` with whole numbers, `X` has shape `(n, d)` and holds `nan` where a reading is missing. Return a new `(n, d)` array: known readings stay as they are, gaps are filled. Do not change the inputs.

There can be 20000 farms. A table of all pairs would need 400 million numbers and does not fit in the memory limit of 256 MB.
