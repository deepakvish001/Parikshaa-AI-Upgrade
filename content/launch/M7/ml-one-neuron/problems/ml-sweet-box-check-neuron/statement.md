Farida's sweet shop in Bhopal measures every box before it leaves: weight in grams, share of sugar, oven temperature, water in parts per million and so on. A tester has opened some boxes and marked each one 1 (good) or 0 (bad). Now one **neuron** has to do the tester's work.

A neuron adds up a row's numbers $x_j$ with one weight $w_j$ each, plus a bias $b$, and says 1 when the score is at least 0:

$$z = \sum_{j=1}^{d} x_j \cdot w_j + b$$

In every case the boxes follow a hidden rule of exactly this form, but the tester is human: near the border his marks wobble, and a few are simply wrong. The columns have very different sizes, some near 0.3 and some near 12000. A column may even hold the same number in every row.

**Write `check_boxes(X, y, X_new)`.** `X` is a float array of shape `(n, d)`, one row per tested box, and `y` holds its `n` marks. `X_new` has shape `(m, d)`: new boxes of the same shop, measured in the same units, though their averages may differ from those of the tested boxes. Return `m` predictions, each 0 or 1. Train in any way you like, with NumPy only.

**You pass a test when at least 90 percent of all its new boxes are right**, counted over all cases of the test together. New boxes are never very close to the hidden border.

The program around your function reads the cases and prints the predictions.
