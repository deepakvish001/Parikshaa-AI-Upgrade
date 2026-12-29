From a log made by an old random rule, estimate the average stars each of `M` new menus would have got.

**Write `judge_menus(period, snack, p, stars, menus, guess)`.** The first four are 1-D arrays of length `n`: row $i$ has the period $x_i$, the snack shown $s_i$ (both integers **from 0**), the chance $p_i$ with which the old rule showed it in that period, and the stars $r_i$. `menus` is `(M, X, S)`: $\pi_m(s \mid x)$ is the chance menu $m$ shows snack $s$ in period $x$. `guess` is `(X, S)`: $g(x, s)$, a possibly bad guess of the stars.

For one menu, row $i$ has weight

$$w_i = \frac{\pi_m(s_i \mid x_i)}{p_i}$$

The three estimates:

$$A_m = \frac{1}{n} \sum_{i=1}^{n} w_i r_i, \quad B_m = \frac{\sum_i w_i r_i}{\sum_i w_i}$$

$$C_m = \frac{1}{n} \sum_{i=1}^{n} \left( \sum_{s} \pi_m(s \mid x_i)\, g(x_i, s) + w_i \, (r_i - g(x_i, s_i)) \right)$$

The inner sum goes over **all** snacks, shown or not. If all weights of a menu are 0, its $B_m$ is `0`.

**Return an array `(M, 3)` with columns $A, B, C$, and the place (from 0) of the menu with the largest $C$.** Values of $C$ within `1e-9` are equal; the **smallest** place wins.
