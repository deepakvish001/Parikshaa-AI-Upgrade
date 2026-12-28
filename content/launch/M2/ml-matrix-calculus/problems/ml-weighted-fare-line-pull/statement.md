An auto union guesses fares with a rule: `fare = x · w + b`. Here `x` holds `d` numbers of a ride (distance, waiting time and so on), `w` holds one price for each of them, and `b` is the fixed part that every ride pays.

Some old bills are hard to read, so ride $i$ has a trust $s_i \ge 0$. A ride with trust 0 is not used at all. The loss of a guess is

$$L(w, b) = \frac{\sum_i s_i \,(x_i \cdot w + b - y_i)^2}{\sum_i s_i} + \lambda \sum_k w_k^2$$

The second part keeps the prices small. The fixed part `b` is **not** in it. If all trusts are 0, the first part is 0.

**Write `loss_and_pull(X, y, s, w, b, lam)`.** Return three things: the loss, the derivative $\partial L / \partial b$, and the array of the `d` derivatives $\partial L / \partial w_k$.

- `X` has shape `(n, d)`, `s` has shape `(n,)` and `w` has shape `(d,)`; `b` and `lam` are plain floats.
- `y` comes as a column of shape `(n, 1)`, just as it was read from the sheet.

Do not change the inputs. The program around your function calls it once for each of up to 1000 guesses `(w, b)` on the same rides, and prints the results.
