A farm office may keep only a few leaves in its yield tree, so it matters which leaf is opened next. Every leaf predicts the mean yield of its farms, and the **error** of the tree is the sum of $(y_i - \text{mean of its leaf})^2$ over all farms, where $y_i$ is the yield of farm `i`. Opening a leaf means cutting it in two at its best cut. The **gain** of that cut is how much the error falls.

The function `best_cut(X, y, rows, low)` is given. It returns `(gain, feature, threshold)` for the farms in the integer array `rows`; both new leaves get at least `low` farms. If no cut has a gain above `1e-9`, it returns `(0.0, -1, 0.0)`.

The tree starts as one leaf, node `0`, with all farms. Each opened leaf makes two new nodes. They get the next two free numbers, first the left one (`X[i, feature] <= threshold`), then the right one. There are two styles:

- `"richest"`: always open the leaf with the **largest gain** in the whole tree. Gains closer than `1e-9` to the largest count as equal: open the smallest node number.
- `"level"`: open the leaves **level by level** from the top, and inside a level from left to right.

A leaf without a cut is never opened; the style goes on with the others. Growing ends when the tree has `budget` leaves, even in the middle of a level, or when no leaf can be opened.

**Write `grow(X, y, budget, low, style)`.** `X` has shape `(n, d)`. Return `(opened, place)`: the list of the opened node numbers in the order of opening, and an integer array with the number of the final leaf of every farm. Do not change the inputs.

The program around your function runs both styles on every case and prints the results.
