A training run was restarted from a saved file after step $k$. From the gradients and the weights logged after the restart, find what the file did not hold.

Each weight has averages $m$ and $v$, both 0 before step 1, and the run has a step counter $t$, also 0. A step with gradient $g$:

$$t \leftarrow t + 1 \qquad m \leftarrow b_1 m + (1 - b_1) g \qquad v \leftarrow b_2 v + (1 - b_2) g^2$$

$$w \leftarrow w - lr \cdot \frac{m / (1 - b_1^t)}{\sqrt{v / (1 - b_2^t)} + eps}$$

The weights were saved well. Exactly one of these happened between step $k$ and step $k + 1$:

- `0`: nothing was lost;
- `1`: $m$ was lost, so it is 0 again for every weight;
- `2`: $v$ was lost, so it is 0 again;
- `3`: the counter was lost, so $t$ is 0 again, while $m$, $v$ are kept;
- `4`: all three were lost.

**Write `what_was_lost(grads, k, w_stop, log, lr, b1, b2, eps)`.** `grads` is `(k + s, d)`, one row per step. `w_stop` holds the weights after step $k$. `log` is `(s, d)`: the weights after steps $k + 1$ to $k + s$, rounded to 6 decimals. Return:

- the code from 0 to 4;
- the **hop**: the length $\|\Delta w\|$ of step $k + 1$ with this loss, divided by the length of the same step when nothing is lost. Take both from the rule, not the rounded log.

Guaranteed: the true code fits the log up to rounding, every other code misses some logged number by `0.0001` or more, and the healthy step $k + 1$ is not shorter than `0.0001`. Do not change the inputs.
