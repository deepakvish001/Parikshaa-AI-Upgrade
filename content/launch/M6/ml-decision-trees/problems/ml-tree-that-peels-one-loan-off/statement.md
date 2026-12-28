A loan desk grows a tree of questions from its old files. The program in the editor runs without an error, but something is wrong. Again and again a question cuts **one or two loans** off a big pile and leaves the rest as mixed as before. The tree uses up its depth, and new loans get poor answers. **Find the mistake and repair the program.** There is one mistake; the reading, the printing and the order of the nodes are right.

This is what `build_tree(X, y, max_depth)` should do. `X` has shape `(n, p)`, whole numbers; `y` holds 0 and 1 (1 = not paid back). A pile with a share $q$ of ones has the impurity $2q(1-q)$.

- The root holds all loans and has depth 0. A node is a **leaf** when all its loans have the same `y`, when its depth is `max_depth`, or when no feature has two different values in it.
- Any other node asks one question `x[feature] <= threshold`: yes goes left, no goes right. A threshold is the middle of two neighbouring different values of that feature in the node. The values are whole numbers, so it ends in `.0` or `.5` and one decimal prints it exactly.
- The best question is this one: draw one loan of the node at random, each equally likely, and look at the impurity of the child it goes to. The **expected value** of that number must be as small as possible.
- Expected values within `1e-9` of the smallest count as equal: then the smallest feature wins, then the smallest threshold.

Return a list with one tuple `(feature, threshold, loans, ones)` for each node: first the node, then everything under its left child, then everything under its right child. A leaf has feature `-1` and threshold `0`.
