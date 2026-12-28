A weather office wants to find past days that look like today. Every day is a row of `D` readings, each scaled to lie from 0 to 1. More readings sound better, but a nearest day only means something if it is clearly nearer than the others. Measure this for the first `d` readings, for **every** `d` from 1 to `D`.

**1. Contrast.** For a new day $q$, let $r_{\min}$ and $r_{\max}$ be the Euclidean distances to its nearest and farthest past day, using only the first $d$ readings:

$$c_d(q) = \frac{r_{\max} - r_{\min}}{r_{\min}}$$

The contrast of $d$ is the **mean** of $c_d(q)$ over the new days. A new day with $r_{\min} = 0$ is left out of the mean for that $d$. If all are left out, the contrast of that $d$ is `-1`.

**2. Box side.** If the past days filled the unit cube evenly, a smaller cube holding a share $f$ of them would need the volume $f$. Its side $s$ follows from

$$s^{d} = f$$

**Write `contrast_by_readings(X, Q, f)`.** `X` is a float array of shape `(n, D)` with the past days, `Q` one of shape `(m, D)` with the new days, and `f` the share $f$ of step 2. Return two arrays of length `D`: the contrast and the box side for `d = 1, 2, ..., D`. Do not change the inputs.

Working out the distances again from the start for each `d` is too slow.
