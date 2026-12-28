Every hour of a bad run eats the budget, so a small program should read the log and name the fault. Step `i` (from 1 to `n`) has a training loss and a validation loss. Both are written in thousandths as whole numbers, so `2350` means 2.350. A loss that was not a number is written as `-1`.

One step is noisy, so we look at sums over a window of the last `w` steps. For $i \ge w$:

$$T_i = \sum_{j=i-w+1}^{i} \text{train}_j \qquad V_i = \sum_{j=i-w+1}^{i} \text{val}_j$$

Check these rules **in this order**. The first one that holds is the answer.

1. **`diverged`**: there is a step `i` where a loss is `-1`, or where $i \ge w$ and $T_i$ is **more than** `blow` times the smallest of $T_w, \ldots, T_i$. Report the first such step.
2. **`overfits`**: let `m` be the step from `w` to `n` with the smallest $V_m$, the earliest one on a tie. The rule holds when $100 \cdot V_n \ge (100 + \text{gap}) \cdot V_m$ and also $T_n < T_m$. Report `m`.
3. **`flat`**: a step $i \ge w + p$ is stuck when $100 \cdot (T_{i-p} - T_i) < \text{gain} \cdot T_{i-p}$, so the last `p` steps won less than `gain` percent. The rule holds when step `n` is stuck. Report the first step of the unbroken row of stuck steps that ends at `n`.
4. **`learning`**: none of the above. Report `n`.

**Write `name_the_fault(train, val, w, blow, gap, p, gain)`.** `train` and `val` are 1-D integer arrays of length `n`. Return the word and the step. Do not change the inputs.
