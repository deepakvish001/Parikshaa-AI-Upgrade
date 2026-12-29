Fill missing readings with averages weighted by how often farms land in the same leaf of a forest.

The **closeness** of farms $i$ and $k$ is the share of the $B$ trees in which they share a leaf, where $[\ldots]$ is 1 when true and 0 when not:

$$p_{ik} = \frac{1}{B} \sum_{b=1}^{B} [\text{leaf}_{ib} = \text{leaf}_{kb}]$$

Leaf numbers belong to their tree: leaf 7 of one tree has nothing to do with leaf 7 of another.

A missing reading of farm $i$ in column $j$ becomes, with $K_j$ the farms whose reading in column $j$ is known,

$$\hat{x}_{ij} = \frac{\sum_{k \in K_j} p_{ik}\, x_{kj}}{\sum_{k \in K_j} p_{ik}}$$

If farm $i$ never shares a leaf with a farm of $K_j$, use the plain mean of the known readings of the column. If the column has no known reading, use 0. Every gap is filled from readings known at the start, never from another filled value.

**Write `fill_gaps(leaves, X)`.** `leaves` has shape `(n, B)` of whole numbers, `X` shape `(n, d)` with `nan` where missing. **Return a new `(n, d)` array**: known readings unchanged, gaps filled. Do not change the inputs.

There can be 20000 farms. A table of all pairs would need 400 million numbers and does not fit in 256 MB.
