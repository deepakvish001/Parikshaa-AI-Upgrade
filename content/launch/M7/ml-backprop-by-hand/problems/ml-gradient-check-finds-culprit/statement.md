Find which claimed gradient entry of a small network is most wrong, by gradient checking.

`X` `(n, d)`, targets `Y` `(n, k)`, and

$$H = \tanh(X W_1 + b_1), \quad P = H W_2 + b_2$$

`W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. The loss $L$ adds $(P - Y)^2$ over the `k` outputs of a row, then takes the **mean over the `n` rows**.

For one parameter $w$, others fixed, the **central difference** is

$$g = \frac{L(w + \epsilon) - L(w - \epsilon)}{2 \epsilon}$$

with $\epsilon$ = `eps`. If $c$ is the claimed gradient, the **relative error** is

$$r = \frac{|g - c|}{\max(|g|, |c|, 0.001)}$$

**Write `find_culprit(X, Y, params, claimed, eps, limit)`.** `params` and `claimed` are dictionaries with keys `"W1"`, `"b1"`, `"W2"`, `"b2"`; a claimed gradient has the shape of its parameter. **Return three things** for the entry with the largest $r$: the array name, its place as a tuple (`(row, column)` in a matrix, `(position,)` in a bias, from 0) and $r$. If the largest $r$ is not above `limit`, return `"none"`, `()` and that largest $r$. Leave the inputs as you found them.
