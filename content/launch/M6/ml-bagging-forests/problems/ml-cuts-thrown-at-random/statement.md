Grow a forest where each node tries **one random cut per column** and keeps the best, using random numbers that are already drawn.

Tree `b` grows from **all** the rows:

1. Node 0 is the root with every row. Nodes are handled in number order. A cut node's left child takes the next free number and its right child the one after.
2. A node is a leaf if it is at depth `depth` (root is 0), has fewer than `min_rows` rows, all its targets are equal, or every column has one single value in it.
3. Otherwise, for each column $j$ take the smallest $\text{lo}_j$ and largest $\text{hi}_j$ **among the rows of this node**. Where $\text{lo}_j < \text{hi}_j$, the cut is

$$c_j = \text{lo}_j + U_{b,k,j} \cdot (\text{hi}_j - \text{lo}_j)$$

with $k$ the node number. Rows with $x_j \le c_j$ go left.

4. Keep the column with the largest fall in variance ($n$ counts rows, $\text{Var}$ is the variance of targets, divided by the number of rows; $l$ and $r$ are left and right):

$$\text{fall} = \text{Var} - \frac{n_l}{n} \text{Var}_l - \frac{n_r}{n} \text{Var}_r$$

Falls closer than `1e-9` are equal; then the smaller column number wins. The node is cut even if the best fall is 0.

A leaf answers with the mean target of its rows, the forest with the mean of its trees.

**Write `thrown_guess(X, y, U, depth, min_rows, Q)`.** Shapes: `X` is `(n, d)`, `y` is `(n,)`, `U` is `(B, K, d)`, `Q` is `(q, d)`. `K` is large enough for every tree; numbers of leaves and unused nodes are not used. **Return the `q` answers** for the rows of `Q` as a 1-D array. Do not change the inputs.

The starter has `predict(forest, X)`: it takes a list of trees as arrays `(feature, threshold, left, right, value)` and returns the mean of the trees. A leaf has `left = right = -1` (feature `-1`, threshold `0`), and a row goes left when `x[feature] <= threshold`.
