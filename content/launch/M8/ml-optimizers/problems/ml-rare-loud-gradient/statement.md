A weight $x$ may move only inside a range from `lo` to `hi`. Most batches push it a little one way. Now and then one batch gives a large gradient the other way, and in total that rare one is right. A trainer that forgets it too soon walks to the wrong end.

Many runs are played side by side. In a run, steps are numbered $t = 1, 2, \dots, T$, and the gradient at step $t$ is

- `loud`, when `t % period == phase`;
- `-quiet`, at every other step.

The loss of step $t$ is $g_t \cdot x$, with the $x$ from **before** the step. Two walkers start at the same `start` and see the same gradients. Both keep two fading averages, 0 at the start, with **no** correction for the early steps:

$$m_t = b_1 m_{t-1} + (1 - b_1) g_t \qquad v_t = b_2 v_{t-1} + (1 - b_2) g_t^2$$

The **plain** walker uses the rate $r_t = \frac{lr}{\sqrt{v_t} + eps}$. The **careful** walker uses the largest rate $c_t$ that is not above $r_t$ and not above any rate it has used before. Each then moves by its own rate and is put back into the range:

$$x \leftarrow \min(hi, \max(lo,\ x - \text{rate} \cdot m_t))$$

The **regret** of a walker is the sum of its $T$ losses minus the smallest sum that one fixed point of the range could have had on the same gradients.

**Write `two_walkers(loud, quiet, period, phase, start, steps, lo, hi, lr, b1, b2, eps)`.** The first five are 1-D arrays with one entry a run; the others are single numbers, the same for every run. Return four 1-D arrays: the last $x$ of the plain walker, the last $x$ of the careful one, the regret of the plain one, the regret of the careful one. Do not change the inputs.

There can be thousands of runs with thousands of steps. The program around your function reads the cases and prints the results.
