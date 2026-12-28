Meera wrote the backward pass of a small network by hand. She thinks that one number in it may be wrong. You can find out without reading her code: turn each parameter a little and watch the loss.

The batch `X` has the shape `(n, d)`, one row per example, and the targets `Y` have the shape `(n, k)`. The network is

$$H = \tanh(X W_1 + b_1), \quad P = H W_2 + b_2$$

`W1` has the shape `(d, h)`, `b1` the shape `(h,)`, `W2` the shape `(h, k)` and `b2` the shape `(k,)`. The loss $L$ adds the squares $(P - Y)^2$ over the `k` outputs of a row and then takes the **mean over the `n` rows**.

For one number $w$ among the parameters, keep all the others as they are and measure

$$g = \frac{L(w + \epsilon) - L(w - \epsilon)}{2 \epsilon}$$

This is called a **central difference**: the slope of the loss, seen from both sides of $w$. Here $\epsilon$ (`eps`) is a small step given in the input. If $c$ is the gradient Meera claims for $w$, its **relative error** is

$$r = \frac{|g - c|}{\max(|g|, |c|, 0.001)}$$

**Write `find_culprit(X, Y, params, claimed, eps, limit)`.** `params` and `claimed` are dictionaries with the keys `"W1"`, `"b1"`, `"W2"`, `"b2"`; a claimed gradient has the shape of its parameter. Find the entry with the largest $r$ and return three things: the name of its array, its place as a tuple (`(row, column)` in a matrix, `(position,)` in a bias, counted from 0) and $r$. If the largest $r$ is not above `limit`, return `"none"`, the empty tuple `()` and that largest $r$. Leave the inputs as you found them.

The program around your function reads the cases and prints the results.
