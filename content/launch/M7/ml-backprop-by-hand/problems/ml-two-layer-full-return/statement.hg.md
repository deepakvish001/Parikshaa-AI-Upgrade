Do layer wale classifier ka loss aur chaaron parameter arrays ke gradients nikaalo.

`(n, d)` shape ke batch `X` ke liye:

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. ReLU ka theek 0 par slope 0.

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

Loss $L$ **`n` rows par** $-\log p_y$ ka **mean** (natural log) hai, $y$ sahi kind.

**`full_return(X, W1, b1, W2, b2, y)` likho.** `y` `(n,)` shape ka integer array, values `0` se `k - 1`. $L$, phir `dW1`, `db1`, `dW2`, `db2` **return karo**, har ek apne array ke shape mein.
