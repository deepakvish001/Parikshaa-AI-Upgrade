A tree that predicts the wheat yield of a farm has been grown very deep. Every node, not only the leaves, keeps a `value`: the prediction to give if the walk ends there. So the tree can be cut at any depth without growing it again.

**Cut at depth $d$** means: a farm starts at the root (depth 0) and walks down until it reaches a leaf **or** a node of depth $d$; the `value` there is its prediction $\hat{y}$. The error is the mean squared error

$$E(d) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Here $n$ is the number of farms, and $\hat{y}_i$ and $y_i$ are the prediction and the true yield of farm $i$.

The tree is given in arrays: `feature`, `threshold`, `left`, `right`, `value`. Node 0 is the root. A farm `x` goes left when `x[feature] <= threshold`, else right. A leaf has `left = right = -1` (feature `-1`, threshold `0`). Other nodes may be numbered in any order.

**Write `errors_by_depth(tree, X, y, X_new, y_new)`.** `tree` is the tuple of the five arrays; `X` has shape `(n, p)` and `X_new` has shape `(m, p)`. Let $D$ be the depth of the deepest node. Return three things: the $D+1$ errors on the training farms `X, y` for $d = 0, 1, \dots, D$; the same for the new farms `X_new, y_new`; and the **smallest** depth whose error on the new farms is within `1e-9` of the smallest one.
