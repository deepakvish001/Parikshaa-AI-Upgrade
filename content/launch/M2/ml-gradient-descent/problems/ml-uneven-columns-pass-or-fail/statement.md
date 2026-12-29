Train any classifier in NumPy on labelled water samples and predict 0 or 1 for new samples.

Each row is one sample. Each column has its own unit: one may hold values near 40000 that change by a few hundred, another values near 0.02 that change by 0.001. Labels are `1` for safe, `0` for not safe.

- Values in a column spread around a middle, and a tiny column can matter as much as a huge one. A column may be the same in every row.
- The label follows one weighted sum of the columns: safe when the sum is above a hidden cut. The cut need not be in the middle, so one label can be much rarer.
- Up to 4 of 100 old labels were written down wrong.
- New samples follow the same rule but may be a very different mix: nearly all on one side.

**Write `predict_unseen(X, y, Z)`.** `X` has shape `(n, d)` (old samples), `y` `(n,)` with 0 and 1, both at least once, and `Z` `(q, d)` (new samples).

**Return an array of `q` predictions, each 0 or 1.** Any NumPy method is allowed. Do not change the inputs.

**The bar:** in every case at least 90 of 100 predictions must be right, that is, `right · 10 ≥ q · 9`. The right answers are not in the input. The surrounding program prints your predictions.
