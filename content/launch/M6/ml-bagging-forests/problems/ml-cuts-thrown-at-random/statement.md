A farm office wants the yield of new farms from old ones. Searching for the best cut in every column is slow, so its trees do something lazy: at each node they **throw one cut per column at random**, keep the best of these few, and let many trees smooth out the luck. The random numbers are already drawn, so there is one right answer.

Tree `b` grows from **all** the rows:

1. Node 0 is the root and holds every row. Nodes are handled in the order of their numbers. When a node is cut, its left child takes the next free number and its right child the one after.
2. A node is a leaf if it is at depth `depth` (the root is at depth 0), or holds fewer than `min_rows` rows, or all its yields are equal, or every column has one single value in it.
3. Otherwise, for each column $j$ take the smallest value $\text{lo}_j$ and the largest $\text{hi}_j$ **among the rows of this node**. Where $\text{lo}_j < \text{hi}_j$, the thrown cut is

$$c_j = \text{lo}_j + U_{b,k,j} \cdot (\text{hi}_j - \text{lo}_j)$$

with $k$ the number of the node. Rows with $x_j \le c_j$ go left, the others right.
4. Keep the column with the largest fall in variance, where $n$ counts rows, $\text{Var}$ is the variance of their yields (divided by the number of rows), and $l$ and $r$ mark the left and the right side:

$$\text{fall} = \text{Var} - \frac{n_l}{n} \text{Var}_l - \frac{n_r}{n} \text{Var}_r$$

Falls closer than `1e-9` count as equal, and then the smaller column number wins. The node is cut even if the best fall is 0.

A leaf answers with the mean yield of its rows. The forest answers with the mean of its trees.

**Write `thrown_guess(X, y, U, depth, min_rows, Q)`.** Shapes: `X` is `(n, d)`, `y` is `(n,)`, `U` is `(B, K, d)` and `Q` is `(q, d)`. `K` is large enough for every tree; the numbers of leaves and of unused nodes are simply not used. Return the `q` answers for the rows of `Q` as a 1-D array. Do not change the inputs.

`predict(forest, X)` is ready in the starter. It takes a list of trees as arrays `(feature, threshold, left, right, value)` and returns the mean of the trees. A leaf has `left = right = -1` (with feature `-1` and threshold `0`), and a row goes left when `x[feature] <= threshold`.
