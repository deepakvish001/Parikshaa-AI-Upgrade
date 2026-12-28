A school canteen's screen shows each student one snack. An old rule picked it **by chance**, and the log has `n` rows: the period of the day $x_i$, the snack shown $s_i$, the chance $p_i$ with which the old rule showed that snack in that period, and the stars $r_i$ the student gave.

Now there are `M` new menus. Menu $m$ is a table: $\pi_m(s \mid x)$ is the chance that it shows snack $s$ in period $x$. The canteen wants to know the average stars each menu **would have got**, without trying any of them. There is also a table of guesses: $g(x, s)$ is somebody's guess of the stars for snack $s$ in period $x$. It may be bad.

For one menu, the weight of row $i$ is

$$w_i = \frac{\pi_m(s_i \mid x_i)}{p_i}$$

Work out three estimates:

$$A_m = \frac{1}{n} \sum_{i=1}^{n} w_i r_i, \quad B_m = \frac{\sum_i w_i r_i}{\sum_i w_i}$$

$$C_m = \frac{1}{n} \sum_{i=1}^{n} \left( \sum_{s} \pi_m(s \mid x_i)\, g(x_i, s) + w_i \, (r_i - g(x_i, s_i)) \right)$$

The inner sum of $C_m$ goes over **all** snacks, shown or not. If all the weights of a menu are 0, its $B_m$ is `0`.

**Write `judge_menus(period, snack, p, stars, menus, guess)`.** The first four are 1-D arrays of length `n` (`period` and `snack` hold integers **counted from 0**), `menus` has shape `(M, X, S)` and `guess` has shape `(X, S)`. Return an array of shape `(M, 3)` with the columns $A, B, C$, and the place, counted from 0, of the menu with the largest $C$. Values of $C$ that differ by at most `1e-9` are equal, and then the **smallest** place wins. The program around your function reads the cases and prints.
