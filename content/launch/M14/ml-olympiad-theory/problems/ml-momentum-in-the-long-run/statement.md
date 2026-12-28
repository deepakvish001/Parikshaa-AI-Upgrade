Near its lowest point a loss is a bowl with curvatures $h_1, \ldots, h_n$, all above 0:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

A setting has a kind, a step size $\eta$ and a momentum $\beta$, and makes $x_{k+1}$ from the last two points. Kind `0` takes the slope where it stands, kind `1` takes it at the look-ahead point $v_k$:

$$\text{kind 0:} \quad x_{k+1} = x_k + \beta (x_k - x_{k-1}) - \eta \nabla f(x_k)$$

$$\text{kind 1:} \quad v_k = x_k + \beta (x_k - x_{k-1}), \quad x_{k+1} = v_k - \eta \nabla f(v_k)$$

The **rate** $r$ of a rule is what one step multiplies the distance to the lowest point by in the long run: the limit superior of $\|x_k\|^{1/k}$, for the worst choice of the first points $x_0, x_1$ (any two points).

Now take **every** rule of this form, with three fixed real numbers $p, q, s$ that may be chosen to fit the curvatures:

$$x_{k+1} = x_k + p (x_k - x_{k-1}) - q \nabla f(x_k) - s \nabla f(x_{k-1})$$

The **floor** is the smallest rate any of them has on this loss.

**Write `long_run(h, kind, eta, beta)`.** `h` is a 1-D float array of length `n`; the other three are 1-D arrays of length `m`, one entry for each setting. Return four things:

- `rates`, a float array with the rate of each setting;
- `best`, the place (from 0) of the setting with the smallest rate; rates closer than `0.000001` to the smallest count as equal to it, and the first of them wins;
- `steps`, the smallest whole number $k \ge 1$ with $r^k \le 0.1$ for the rate $r$ of the best setting, or `-1` if that rate is 1 or more;
- `floor`.

Do not change the inputs.
