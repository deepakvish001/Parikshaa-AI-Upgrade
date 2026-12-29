**Find the bug** in a tool that measures how far each training step moves a layer, compared with the layer's size.

A layer has `s` weights. `start` holds them before the first step, and row $i$ of `steps` holds what step $i$ **adds** to them. So before step $i$ the weights are

$$w_i = \text{start} + \text{steps}_1 + \dots + \text{steps}_{i-1}$$

**`move_report(start, steps, low, high)` should work like this.** The size of a list of numbers $v$ is $\|v\| = \sqrt{\sum_j v_j^2}$. For each step the move is

$$q_i = \log_{10} \frac{\|\text{steps}_i\|}{\|w_i\|}$$

- A step that adds only zeros, or starts from weights that are all 0, has no move: leave it out everywhere.
- Return the mean of $q_i$ over the steps left, and how many of them lie outside the band, $q_i < \text{low}$ or $q_i > \text{high}$. With no step left, return 0 and 0.

Do not change the inputs.

**What people see.** When the weights and steps of a layer all have about the same size, the report is right. But a layer where one or two weights pass close to 0 is reported as moving wildly, with nearly every step above the band, although plots show it hardly moves.

**Find what is wrong and repair `move_report`.**
