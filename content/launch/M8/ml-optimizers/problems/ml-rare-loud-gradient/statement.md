Compare an optimiser whose rate can grow back with one whose rate never rises, on a bounded weight.

A weight $x$ stays in `lo` to `hi`. In each run, steps are $t = 1, 2, \dots, T$, and the gradient is

- `loud` when `t % period == phase`;
- `-quiet` at every other step.

The loss of step $t$ is $g_t \cdot x$, with $x$ from **before** the step. Two walkers start at `start` with the same gradients. Both keep averages, 0 at the start, with **no** bias correction:

$$m_t = b_1 m_{t-1} + (1 - b_1) g_t \qquad v_t = b_2 v_{t-1} + (1 - b_2) g_t^2$$

The **plain** walker uses $r_t = \frac{lr}{\sqrt{v_t} + eps}$. The **careful** walker uses the largest rate $c_t$ that is not above $r_t$ nor any rate it used before. Each moves by its own rate and is clipped:

$$x \leftarrow \min(hi, \max(lo,\ x - \text{rate} \cdot m_t))$$

The **regret** is the sum of a walker's $T$ losses minus the smallest sum one fixed point of the range could have had on the same gradients.

**Write `two_walkers(loud, quiet, period, phase, start, steps, lo, hi, lr, b1, b2, eps)`.** The first five are 1-D arrays, one entry per run; the rest are single numbers. Return four 1-D arrays: last $x$ of plain, last $x$ of careful, regret of plain, regret of careful. Do not change the inputs. There can be thousands of runs with thousands of steps.
