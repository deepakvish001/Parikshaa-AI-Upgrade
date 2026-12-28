An old stone staircase climbs to a hill temple. Step `i` is now at height `y[i]`, but some steps have sunk. The masons will set new heights `x` so that every step is high enough above the one before it:

$$x_{i+1} \ge x_i + \text{rise}_i \quad \text{for } i = 0, \dots, n-2$$

Moving a step costs more when its stone is heavy. Among all heights that follow the rules, they want the ones with the smallest cost

$$C = \frac{1}{2} \sum_i w_i (x_i - y_i)^2$$

Heights may be negative, and there is always exactly one best row.

The temple also asks what each rule costs. The **price** `p[i]` of rule `i` is the rate at which the smallest possible cost $C$ grows when `rise[i]` alone is made a little bigger. For example, a price of 3 means that 0.01 more rise costs about 0.03 more. A rule that holds with room to spare has price 0. This rate always exists, and it is never negative.

**Write `fix_stairs(y, w, rise)`.** `y` and `w` are float arrays of shape `(n,)`, all weights are above 0, and `rise` is a float array of shape `(n - 1,)` with numbers from 0 on. Return `x` of shape `(n,)` and `p` of shape `(n - 1,)`. For `n = 1` the arrays `rise` and `p` are empty. Do not change the inputs.

The masons keep the prices as a proof: with them anyone can check in one pass that no cheaper staircase exists.
