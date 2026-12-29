Grow a regression tree with a limited number of leaves in two styles, and report which leaves opened.

The **error** of the tree is the sum of $(y_i - \text{mean of its leaf})^2$ over all rows. Opening a leaf cuts it in two at its best cut; the **gain** is how much the error falls.

`best_cut(X, y, rows, low)` is given. It returns `(gain, feature, threshold)` for the rows in the integer array `rows`; both new leaves get at least `low` rows. If no cut has gain above `1e-9`, it returns `(0.0, -1, 0.0)`.

The tree starts as one leaf, node `0`, with all rows. An opened leaf makes two new nodes with the next two free numbers, first the left (`X[i, feature] <= threshold`), then the right.

- `"richest"`: always open the leaf with the **largest gain** in the whole tree. Gains closer than `1e-9` to the largest are equal: open the smallest node number.
- `"level"`: open leaves **level by level** from the top, left to right inside a level.

A leaf without a cut is never opened. Growing ends when the tree has `budget` leaves, even in the middle of a level, or when no leaf can be opened.

**Write `grow(X, y, budget, low, style)`.** `X` has shape `(n, d)`. **Return `(opened, place)`**: the list of opened node numbers in order, and an integer array with the number of the final leaf of every row. Do not change the inputs.
