Share the credit for a forest's variance reductions among the columns.

Tree `b` trained on its own draw: `counts[b][i]` says how many times row `i` was drawn. It can be 0, and then the row does not exist for that tree. A row drawn three times counts as three rows everywhere below.

For node $v$ of tree $b$, let $W_v$ be the number of drawn rows reaching it and $\text{Var}_v$ the variance of their targets (divide by $W_v$). The fall of split node $v$ with children $l$, $r$ is

$$g_v = \frac{W_v}{W_{\text{root}}} \left( \text{Var}_v - \frac{W_l}{W_v} \text{Var}_l - \frac{W_r}{W_v} \text{Var}_r \right)$$

A node with no rows has variance 0, and a split node with no rows has $g_v = 0$.

1. In each tree, add up $g_v$ over the split nodes of each column.
2. Divide the tree's `d` sums by their total, so they add to 1. If the total is below `1e-9`, the tree gives 0 to every column.
3. The credit of a column is its mean over **all** trees, including those that gave only zeros.

**Write `cut_credit(trees, X, y, counts)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `counts` shape `(B, n)`. **Return the `d` credits** as a 1-D array. Do not change the inputs.

A tree is a tuple `(feature, threshold, left, right)`. Node 0 is the root, a leaf has `left = right = -1` (feature `-1`, threshold `0`), and a row goes left when `x[feature] <= threshold`. Other nodes are numbered in any order: a child's number may be smaller than its parent's.
