A plant nursery has found a seedling without a tag. It has `n` seedlings whose tray is known, so it looks at the ones most like the lost one and lets them vote.

Each seedling is a row of `d` measurements in millimetres: only its height (`d = 1`), or its height and its leaf width (`d = 2`). Two seedlings are alike when the **distance** between their rows is small. For a known row $x$ and the lost seedling $q$:

$$\text{dist}(x, q) = \sqrt{\sum_{j=1}^{d} (x_j - q_j)^2}$$

In words: subtract measurement by measurement, square, add, take the root.

1. Find the `k` known seedlings with the smallest distance. If two are equally far, the one with the **smaller row index** comes first.
2. Each of these `k` gives one vote to its own tray.
3. The tray with the most votes wins. If trays have equally many votes, the **smallest tray number** wins.

**Write `tray_for(X, tray, q, k)`.** `X` is an integer array of shape `(n, d)`, `tray` an integer array of length `n`, and `q` an integer array of length `d`. Return the winning tray and how many votes it got. Do not change the inputs.

The program around your function reads the cases and prints the results.
