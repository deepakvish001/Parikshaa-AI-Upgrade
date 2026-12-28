Meena worked out the gradient of a loss by hand: one slope for each of the $d$ numbers of a point $x$. Before training with it she wants a program that checks every slope and names the wrong ones.

The program may only **call** the loss. For coordinate $j$, let $e_j$ be the vector with 1 at place $j$ and 0 elsewhere. The measured slope is

$$m_j = \frac{\text{loss}(x + h\, e_j) - \text{loss}(x - h\, e_j)}{2h}$$

With $g_j$ for Meena's slope, the **relative error** is

$$r_j = \frac{|g_j - m_j|}{\max(|g_j|,\ |m_j|,\ 0.001)}$$

A coordinate is wrong when $r_j$ is **greater than** `tol`.

**Write `inspect_slopes(loss, x, claimed, h, tol)`.** `loss` is a function that takes an array of shape `(d,)` and returns one number. `x` and `claimed` have shape `(d,)`. `x` may hold whole numbers as an integer array. Return the $d$ relative errors and the list of wrong coordinates, counted from 0, in rising order. `x` must be unchanged when your function returns.

The program around your function builds the loss from a table $A$ with $n$ rows, targets $y$ and a number `lam`:

$$\text{loss}(x) = \frac{1}{n}\sum_{i=1}^{n} (A_i \cdot x - y_i)^2 + \text{lam} \cdot \sum_{j} x_j^4$$
