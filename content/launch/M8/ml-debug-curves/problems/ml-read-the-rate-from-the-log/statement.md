A cycle stand lends out cycles, and a small model guesses how many will be hired each hour. The best run of the month is on the disk, but nobody wrote down its **learning rate** and **momentum**. Only the log is left.

The log of a run with $T$ steps and $m$ weights holds the weights $w_0, w_1, \dots, w_T$ (one row each) and the gradients $g_0, \dots, g_{T-1}$. Row $g_t$ was measured at $w_t$, just before the step that leads to $w_{t+1}$. The run started with velocity $v_0 = 0$ and used this rule in every step:

$$v_{t+1} = \mu \, v_t + g_t, \qquad w_{t+1} = w_t - \text{lr} \cdot v_{t+1}$$

The log is rounded, so no pair fits it perfectly. Put each logged move into the rule as the move it is: with $d_t = w_{t+1} - w_t$ for $t \ge 0$, and $d_{-1} = 0$ because there was no move before the first, the rule says $d_t = \mu \, d_{t-1} - \text{lr} \cdot g_t$. The **misfit** of a pair is

$$\sum_{t=0}^{T-1} \left\| d_t - \mu \, d_{t-1} + \text{lr} \cdot g_t \right\|^2$$

**`read_run(W, G)` should** return the pair `lr`, `mu` with the smallest misfit over **all** $T$ steps and all $m$ weights. `W` has shape `(T + 1, m)` and `G` has shape `(T, m)`. Both answers may be any real numbers: do not round them or cut them to a range. Do not change the inputs.

**What people see.** For a run whose gradient stays the same all the time, the tool reads both numbers well. When the gradient changes from step to step, it may name a rate many times too large, or a momentum below zero. For the shortest logs it is far off as well.

The program runs. **Find what is wrong and repair `read_run`.**
