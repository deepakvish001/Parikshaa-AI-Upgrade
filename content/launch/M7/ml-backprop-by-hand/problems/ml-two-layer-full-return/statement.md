A hostel gate has `d` door sensors, and a small network guesses from them which of `k` kinds of visitor has come. For a batch `X` of shape `(n, d)`, one row per visit:

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`W1` has the shape `(d, h)`, `b1` the shape `(h,)`, `W2` the shape `(h, k)` and `b2` the shape `(k,)`. The maximum is the ReLU, taken cell by cell; its slope at exactly 0 is 0. Softmax turns each row of scores `S` into shares that add up to 1:

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

The loss $L$ is the **mean over the `n` rows** of $-\log p_y$, with the natural log, where $y$ is the right kind for that row.

**Write `full_return(X, W1, b1, W2, b2, y)`.** `y` is an integer array of shape `(n,)` with values from 0 to `k - 1`. Return five things in this order: the loss $L$, then its gradients `dW1`, `db1`, `dW2`, `db2`. Each gradient has the same shape as the array it belongs to and says how fast $L$ grows when that entry grows.

The program around your function reads the cases and prints the results.
