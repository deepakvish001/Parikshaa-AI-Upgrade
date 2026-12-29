Return the loss of a weighted linear model with an L2 penalty, and its derivatives for `b` and `w`.

A fare is guessed as `fare = x · w + b`, where `x` holds `d` numbers of a ride. Ride $i$ has trust $s_i \ge 0$; 0 means unused. The loss is

$$L(w, b) = \frac{\sum_i s_i \,(x_i \cdot w + b - y_i)^2}{\sum_i s_i} + \lambda \sum_k w_k^2$$

`b` is **not** in the penalty. If all trusts are 0, the first part is 0.

**Write `loss_and_pull(X, y, s, w, b, lam)`.**

**Return three things:** the loss, $\partial L / \partial b$, and the array of the `d` derivatives $\partial L / \partial w_k$.

- `X` is `(n, d)`, `s` `(n,)`, `w` `(d,)`; `b` and `lam` are floats.
- `y` is a column of shape `(n, 1)`.

Do not change the inputs. The surrounding program calls it for up to 1000 guesses `(w, b)` on the same rides and prints the results.
