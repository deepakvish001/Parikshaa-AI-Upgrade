Find new step heights with minimum rises at the least weighted cost, plus the price of every rule.

Step `i` is at height `y[i]`. New heights `x` must satisfy

$$x_{i+1} \ge x_i + \text{rise}_i \quad \text{for } i = 0, \dots, n-2$$

with the smallest cost

$$C = \frac{1}{2} \sum_i w_i (x_i - y_i)^2$$

Heights may be negative; there is exactly one best row. The **price** `p[i]` of rule `i` is the rate at which the smallest $C$ grows when `rise[i]` alone is made a little bigger: a price of 3 means 0.01 more rise costs about 0.03 more. A rule holding with room to spare has price 0. The rate always exists and is never negative.

**Write `fix_stairs(y, w, rise)`.** `y`, `w` are float arrays of shape `(n,)`, all weights above 0; `rise` is a float array of shape `(n - 1,)` with numbers from 0 on.

**Return `x` of shape `(n,)` and `p` of shape `(n - 1,)`.** For `n = 1`, `rise` and `p` are empty. Do not change the inputs.
