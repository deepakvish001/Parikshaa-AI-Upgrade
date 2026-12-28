A lab trains a model that puts tags like "wedding" or "monsoon" on songs. To see whether the learning rate suits each layer, a tool measures how far every step moves the layer, compared with how large the layer is. A junior engineer wrote it, and you review it.

A layer has `s` weights. `start` holds them before the first step, and row $i$ of `steps` holds what step $i$ **adds** to them. So before step $i$ the weights are

$$w_i = \text{start} + \text{steps}_1 + \dots + \text{steps}_{i-1}$$

This is what `move_report(start, steps, low, high)` **should** do. The size of a list of numbers $v$ is $\|v\| = \sqrt{\sum_j v_j^2}$. For each step the move is

$$q_i = \log_{10} \frac{\|\text{steps}_i\|}{\|w_i\|}$$

- A step that adds only zeros, or that starts from weights that are all 0, has no move: leave it out everywhere.
- Return the mean of $q_i$ over the steps that are left, and how many of them lie outside the band, that is $q_i < \text{low}$ or $q_i > \text{high}$. With no step left, return 0 and 0.

Do not change the inputs.

**What people see.** For a layer whose weights all have about the same size, and whose steps do too, the report is right. But a layer in which one or two weights happen to pass close to 0 is reported as moving wildly, with nearly every step above the band. The team has lowered the learning rate three times because of it, and plots show that this layer hardly moves.

The program runs. **Find what is wrong and repair `move_report`.**
