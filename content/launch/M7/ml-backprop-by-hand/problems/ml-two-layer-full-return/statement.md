Compute the loss of a two-layer classifier and the gradients of all four parameter arrays.

For a batch `X` of shape `(n, d)`:

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. The ReLU has slope 0 at exactly 0.

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

The loss $L$ is the **mean over the `n` rows** of $-\log p_y$ (natural log), $y$ the right kind.

**Write `full_return(X, W1, b1, W2, b2, y)`.** `y` is an integer array `(n,)` with values `0` to `k - 1`. **Return** $L$, then `dW1`, `db1`, `dW2`, `db2`, each with the shape of its array.
