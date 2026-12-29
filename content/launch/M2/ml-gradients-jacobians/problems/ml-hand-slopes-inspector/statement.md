Check a hand-written gradient against numerical slopes and list the wrong coordinates.

You may only **call** the loss. With $e_j$ the vector with 1 at place $j$ and 0 elsewhere:

$$m_j = \frac{\text{loss}(x + h\, e_j) - \text{loss}(x - h\, e_j)}{2h}$$

For claimed slope $g_j$, the **relative error** is

$$r_j = \frac{|g_j - m_j|}{\max(|g_j|,\ |m_j|,\ 0.001)}$$

A coordinate is wrong when $r_j$ is **greater than** `tol`.

**Write `inspect_slopes(loss, x, claimed, h, tol)`.** `loss` takes an array of shape `(d,)` and returns one number. `x` and `claimed` have shape `(d,)`. `x` may be an integer array.

**Return the $d$ relative errors and the list of wrong coordinates, from 0, in rising order.** `x` must be unchanged when you return.

The surrounding program builds the loss from a table $A$ with $n$ rows, targets $y$ and a number `lam`:

$$\text{loss}(x) = \frac{1}{n}\sum_{i=1}^{n} (A_i \cdot x - y_i)^2 + \text{lam} \cdot \sum_{j} x_j^4$$
