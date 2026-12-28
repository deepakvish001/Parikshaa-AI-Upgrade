A lab trains models that tell from a photo how ripe a mango is. Every night many runs go side by side, and in the morning a board gives each run one name. A junior engineer wrote the board, and you review it.

`L` is a 2-D array: one row for each run, one column for each step, and $L_{i,j}$ is the loss of run $i$ at step $j$. Steps are counted from 1. A log may hold `inf`, or `nan` where no loss could be worked out; ordinary numbers may come again after such a value. This is what `read_board(L, limit, jump, share)` **should** do. Each run gets the **first** name in this list that fits:

1. `blown`: some loss is above `limit` (`inf` is), or is `nan`. Its step is the first such step.
2. `spiky`: some loss is more than `jump` times the loss one step before, $L_{i,j} > \text{jump} \cdot L_{i,j-1}$. Its step is the first such $j$.
3. `flat`: the lowest loss of the run is still above $(1 - \text{share}) \cdot L_{i,1}$. Its step is 0.
4. `ok`: everything else. Its step is 0.

Return the list of names and the list of steps, one entry for each run. Do not change `L`.

**What people see.** Runs that climb over the limit are caught, and spiky and flat runs get the right names too. But this morning the board said `ok` for a mango model whose weights were useless, and the team put it on the phone app.

The program runs. **Find what is wrong and repair `read_board`.**
