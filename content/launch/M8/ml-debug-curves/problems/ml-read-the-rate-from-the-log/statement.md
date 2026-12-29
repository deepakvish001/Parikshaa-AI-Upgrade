**Find the bug** in code that recovers the learning rate and momentum of a run from its log.

A run with $T$ steps and $m$ weights logs the weights $w_0, w_1, \dots, w_T$ and the gradients $g_0, \dots, g_{T-1}$, one row each. $g_t$ was measured at $w_t$, just before the step to $w_{t+1}$. It started with velocity $v_0 = 0$:

$$v_{t+1} = \mu \, v_t + g_t, \qquad w_{t+1} = w_t - \text{lr} \cdot v_{t+1}$$

The log is rounded, so no pair fits exactly. With the moves $d_t = w_{t+1} - w_t$ for $t \ge 0$, and $d_{-1} = 0$ (no move before the first), the rule says $d_t = \mu \, d_{t-1} - \text{lr} \cdot g_t$. The **misfit** of a pair is

$$\sum_{t=0}^{T-1} \left\| d_t - \mu \, d_{t-1} + \text{lr} \cdot g_t \right\|^2$$

**`read_run(W, G)` should** return the pair `lr`, `mu` with the smallest misfit over **all** $T$ steps and all $m$ weights. `W` has shape `(T + 1, m)`, `G` shape `(T, m)`. Both answers may be any real numbers: do not round or clip them. Do not change the inputs.

**What people see.** When the gradient stays the same all the time, both numbers are read well. When it changes from step to step, the rate may be many times too large, or the momentum below zero. The shortest logs are far off too.

**Find what is wrong and repair `read_run`.**
