For a deep regression tree, compute the error at every depth on training and new data, and pick the best depth.

Every node keeps a `value`. **Cut at depth $d$** means: a farm starts at the root (depth 0) and walks down until it reaches a leaf **or** a node of depth $d$; the `value` there is $\hat{y}$.

$$E(d) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

$n$ is the number of farms, $\hat{y}_i$ and $y_i$ the prediction and true yield of farm $i$.

The tree is in arrays `feature`, `threshold`, `left`, `right`, `value`. Node 0 is the root. A farm `x` goes left when `x[feature] <= threshold`. A leaf has `left = right = -1` (feature `-1`, threshold `0`). Other nodes may be numbered in any order.

**Write `errors_by_depth(tree, X, y, X_new, y_new)`.** `tree` is the tuple of the five arrays; `X` has shape `(n, p)`, `X_new` shape `(m, p)`. Let $D$ be the depth of the deepest node. **Return three things:** the $D+1$ errors on `X, y` for $d = 0, 1, \dots, D$; the same for `X_new, y_new`; and the **smallest** depth whose error on the new farms is within `1e-9` of the smallest.
