**Find the bug** in code that names the health of each training run from its loss curve.

`L` is a 2-D array: one row per run, one column per step; $L_{i,j}$ is the loss of run $i$ at step $j$, counted from 1. A log may hold `inf`, or `nan` where no loss could be worked out; ordinary numbers may come again after it.

**`read_board(L, limit, jump, share)` should work like this.** Each run gets the **first** name that fits:

1. `blown`: some loss is above `limit` (`inf` is), or is `nan`. Its step is the first such step.
2. `spiky`: some loss is more than `jump` times the loss one step before, $L_{i,j} > \text{jump} \cdot L_{i,j-1}$. Its step is the first such $j$.
3. `flat`: the lowest loss of the run is still above $(1 - \text{share}) \cdot L_{i,1}$. Its step is 0.
4. `ok`: everything else. Its step is 0.

Return the list of names and the list of steps, one entry per run. Do not change `L`.

**What people see.** Runs that climb over the limit are caught, and spiky and flat runs get the right names. But the board said `ok` for a model whose weights were useless, and it was shipped.

**Find what is wrong and repair `read_board`.**
