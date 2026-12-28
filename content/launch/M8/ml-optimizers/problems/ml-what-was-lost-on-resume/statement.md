A training run was stopped after step $k$ and started again from a saved file. The loss jumped, and somebody thinks the file did not hold everything. You have the gradients of all steps and the weights that were logged right after the restart. Find out what was missing.

Each weight has two averages, $m$ and $v$, both 0 before step 1, and the run has one step counter $t$, which is 0 before step 1. A step with gradient $g$ does, for every weight:

$$t \leftarrow t + 1 \qquad m \leftarrow b_1 m + (1 - b_1) g \qquad v \leftarrow b_2 v + (1 - b_2) g^2$$

$$w \leftarrow w - lr \cdot \frac{m / (1 - b_1^t)}{\sqrt{v / (1 - b_2^t)} + eps}$$

The weights themselves were saved well. Exactly one of these happened between step $k$ and step $k + 1$:

- `0`: nothing was lost;
- `1`: $m$ was lost, so it is 0 again for every weight;
- `2`: $v$ was lost, so it is 0 again for every weight;
- `3`: the counter was lost, so $t$ is 0 again, while $m$ and $v$ are kept;
- `4`: all three were lost.

After that the run goes on with the rule above.

**Write `what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps)`.** `grads` has the shape `(k + s, d)`, one row a step. `w_stop` holds the `d` weights after step $k$. `log` has the shape `(s, d)`: the weights after the steps $k + 1$ to $k + s$, rounded to 6 decimals. Return two values:

- the code from 0 to 4;
- the **hop**: the length $\|\Delta w\|$ of step $k + 1$ as the rule gives it with this loss, divided by the length the same step has when nothing is lost. Take both from the rule, not from the rounded log.

It is guaranteed that the true code fits the log up to the rounding, that each other code misses at least one logged number by `0.0001` or more, and that the healthy step $k + 1$ is not shorter than `0.0001`. Do not change the inputs.
