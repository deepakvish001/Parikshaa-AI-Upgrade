Find which tray an untagged seedling belongs to, by a vote of the `k` known seedlings most like it.

Each seedling is a row of `d` measurements in millimetres: height (`d = 1`), or height and leaf width (`d = 2`). For a known row $x$ and the lost seedling $q$:

$$\text{dist}(x, q) = \sqrt{\sum_{j=1}^{d} (x_j - q_j)^2}$$

1. Take the `k` known seedlings with the smallest distance. If two are equally far, the **smaller row index** comes first.
2. Each gives one vote to its own tray.
3. The tray with the most votes wins. On equal votes the **smallest tray number** wins.

**Write `tray_for(X, tray, q, k)`.** `X` is an integer array of shape `(n, d)`, `tray` an integer array of length `n`, and `q` an integer array of length `d`. **Return the winning tray and how many votes it got.** Do not change the inputs.
