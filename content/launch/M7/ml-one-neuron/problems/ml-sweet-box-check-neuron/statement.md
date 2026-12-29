Train a single neuron on labelled rows with noisy labels, and predict the labels of new rows.

A neuron gives each row a score, with weights $w_j$ and bias $b$, and predicts 1 when the score is at least 0:

$$z = \sum_{j=1}^{d} x_j \cdot w_j + b$$

In every case the labels follow a hidden rule of exactly this form, but near the border some labels wobble and a few are simply wrong. The columns have very different sizes, some near 0.3 and some near 12000. A column may even hold the same number in every row.

**Write `check_boxes(X, y, X_new)`.** `X` is a float array of shape `(n, d)`, one row per labelled box, and `y` holds its `n` labels, 1 (good) or 0 (bad). `X_new` has shape `(m, d)`: new rows in the same units, though their averages may differ from those of `X`.

**Return** `m` predictions, each 0 or 1. Train in any way you like, with NumPy only.

**You pass a test when at least 90 percent of all its new boxes are right**, counted over all cases of the test together. New boxes are never very close to the hidden border.
