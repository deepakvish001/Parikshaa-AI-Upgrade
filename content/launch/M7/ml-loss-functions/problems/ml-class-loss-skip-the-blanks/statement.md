In an old khata some entries have no category written beside them. A model learns to fill in one of `k` categories. For every entry it gives `k` raw scores, the **logits** $z$. The chance of category $j$ in row $i$ is

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_c \exp(z_{ic})}$$

The label $y_i$ is the right category, from 0 to `k - 1`. A row whose label equals the number `blank` was never filled in: it teaches nothing. The number `blank` can be negative, but it can also be one of 0 to `k - 1`; then that category is never learned.

With $K$ the set of the rows that are not blank, the loss is the mean over those rows only:

$$L = \frac{1}{|K|} \sum_{i \in K} -\log(p_{i y_i})$$

**Write `filled_rows_bill(logits, label, blank)`.** `logits` is a float array of shape `(n, k)`, `label` a whole-number array of shape `(n,)`. Return the loss $L$ and an array of shape `(n, k)` with its slopes $\partial L / \partial z_{ij}$. A blank row has slope 0 everywhere. If all rows are blank, the loss is `0.0` and all slopes are 0.

`log` is the natural log. Logits go up to 1000 in size, and your answer must be right there too. Do not change the inputs.

The program around your function reads the cases and prints the results.
