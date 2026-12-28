A scooter repair chain trained a forest that predicts the repair bill. Every split in it made the bills on its two sides more alike. The chain wants to share the credit for that among the columns: age, kilometres, brand code and so on.

Each tree was trained on its own lucky draw: `counts[b][i]` says how many times bill `i` was drawn for tree `b`. It can be 0, and then the row does not exist for that tree. A row drawn three times counts as three rows, everywhere below.

For a node $v$ of tree $b$, let $W_v$ be the number of drawn rows that reach it, and $\text{Var}_v$ the variance of their bills (divide by $W_v$). The fall made by a split node $v$ with children $l$ and $r$ is

$$g_v = \frac{W_v}{W_{\text{root}}} \left( \text{Var}_v - \frac{W_l}{W_v} \text{Var}_l - \frac{W_r}{W_v} \text{Var}_r \right)$$

A node with no rows has variance 0, and a split node with no rows has $g_v = 0$.

1. In each tree, add up $g_v$ over the split nodes of each column.
2. Divide the tree's `d` sums by their total, so they add up to 1. If the total is below `1e-9`, this tree gives 0 to every column.
3. The credit of a column is its mean over **all** the trees, also those that gave only zeros.

**Write `cut_credit(trees, X, y, counts)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `counts` has shape `(B, n)`. Return the `d` credits as a 1-D array. Do not change the inputs.

A tree is a tuple of arrays `(feature, threshold, left, right)`. Node 0 is the root, a leaf has `left = right = -1` (with feature `-1` and threshold `0`), and a row goes left when `x[feature] <= threshold`. The other nodes are numbered in any order: a child's number may be smaller than its parent's.
