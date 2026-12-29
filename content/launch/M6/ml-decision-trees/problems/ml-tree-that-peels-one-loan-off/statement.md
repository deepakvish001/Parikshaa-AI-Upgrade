Repair a tree builder that runs without an error but keeps cutting **one or two loans** off a big pile, leaving the rest as mixed as before. There is one mistake; reading, printing and node order are right.

`build_tree(X, y, max_depth)`: `X` has shape `(n, p)` of whole numbers; `y` holds 0 and 1 (1 = not paid back). A pile with share $q$ of ones has impurity $2q(1-q)$.

- The root holds all loans, depth 0. A node is a **leaf** when all its loans have the same `y`, its depth is `max_depth`, or no feature has two different values in it.
- Any other node asks `x[feature] <= threshold`: yes goes left. A threshold is the middle of two neighbouring different values of the feature in the node, so it ends in `.0` or `.5`.
- The best question: draw one loan of the node at random, each equally likely, and look at the impurity of the child it goes to. The **expected value** of that number must be as small as possible.
- Expected values within `1e-9` of the smallest are equal: smallest feature, then smallest threshold.

**Return a list with one tuple `(feature, threshold, loans, ones)` per node:** first the node, then everything under its left child, then under its right child. A leaf has feature `-1` and threshold `0`.
