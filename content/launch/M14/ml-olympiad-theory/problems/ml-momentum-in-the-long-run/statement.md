For heavy-ball and Nesterov momentum on a quadratic bowl, find each setting's long-run rate, the best setting and the best rate possible.

**Write `long_run(h, kind, eta, beta)`.** `h` 1-D float array of length `n`; the others length `m`, one entry per setting. The loss:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

with all $h_i > 0$. Kind `0` (slope where it stands), kind `1` (look-ahead):

$$\text{kind 0:} \quad x_{k+1} = x_k + \beta (x_k - x_{k-1}) - \eta \nabla f(x_k)$$

$$\text{kind 1:} \quad v_k = x_k + \beta (x_k - x_{k-1}), \quad x_{k+1} = v_k - \eta \nabla f(v_k)$$

The **rate** $r$ is $\limsup \|x_k\|^{1/k}$ for the worst first points $x_0, x_1$. The **floor** is the smallest rate over **every** rule with fixed real $p, q, s$ (chosen for these curvatures):

$$x_{k+1} = x_k + p (x_k - x_{k-1}) - q \nabla f(x_k) - s \nabla f(x_{k-1})$$

**Return four things:**

- `rates`, one per setting;
- `best`, place (from 0) of the smallest rate; within `0.000001` of the smallest is equal, first wins;
- `steps`, smallest whole $k \ge 1$ with $r^k \le 0.1$ for the best $r$, or `-1` if that rate is 1 or more;
- `floor`.

Do not change the inputs.
