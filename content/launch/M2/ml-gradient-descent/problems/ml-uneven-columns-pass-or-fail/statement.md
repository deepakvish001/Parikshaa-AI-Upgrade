A lab in the hills tests water from springs. Every sample is one row of measurements, each in its own unit: one column may hold values near 40000 that change by a few hundred, the next one values near 0.02 that change by 0.001. For the old samples the lab knows the answer: `1` for safe, `0` for not safe. For the new samples it needs a prediction.

What is known about the data:

- In every column the values spread around some middle, and a column of tiny values can matter just as much as one of huge values. A column may also hold the same value in every row.
- The answer follows one weighted sum of the columns: a sample is safe when the sum is above a hidden cut. The cut need not lie in the middle, so one answer can be much rarer than the other.
- Up to 4 of 100 old answers were written down wrong.
- The new samples come from the same instruments and follow the same rule, but they may be a very different mix: nearly all of them may lie on one side.

**Write `predict_unseen(X, y, Z)`.** `X` has shape `(n, d)`: the old samples. `y` has shape `(n,)` and holds 0 and 1, both at least once. `Z` has shape `(q, d)`: the new samples. Return an array of `q` predictions, each 0 or 1. You may use any method built with NumPy. Do not change the inputs.

**The bar:** in every case at least 90 of 100 predictions must be right, that is, `right · 10 ≥ q · 9`. The judge counts them; the right answers are not in the input.

The program around your function reads the cases and prints the predictions.
