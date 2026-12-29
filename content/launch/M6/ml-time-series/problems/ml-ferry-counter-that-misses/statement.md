Estimate a hidden level and its variance for **every** day from noisy, sometimes missing counts, with a Kalman filter.

The state $z_t$ holds the **level** then the **trend**; $F$ has rows $(1, 1)$ and $(0, 1)$:

$$z_t = F z_{t-1} + w_t, \quad y_t = \text{level}_t + e_t$$

Independent normal shocks in $w_t$ have variance `shake` on the level and `bend` on the trend; the reading error $e_t$ has variance `noise`. **Before day 0**, $\mu = (\text{level0}, \text{trend0})$ and $P$ (2 by 2) has `spread` on the diagonal, 0 elsewhere.

**1. Move**, every day but day 0, also broken days. $Q$ has `shake`, `bend` on its diagonal:

$$\mu' = F \mu, \quad P' = F P F^\top + Q$$

**2. Correct**, only with a reading. With $v = y_t - \mu_0$, $s = P_{00} + \text{noise}$, $k = P_{:,0} / s$:

$$\mu' = \mu + k \cdot v, \quad P' = P - s \cdot k k^\top$$

The log likelihood (natural log; broken days add nothing):

$$\log L = -\frac{1}{2} \sum_{\text{readings}} \left( \log(2 \pi s) + \frac{v^2}{s} \right)$$

**Write `follow_counter(readings, level0, trend0, spread, shake, bend, noise)`.** `readings` is a 1-D float array; a broken day is `np.nan`. **Return three things:** the levels $\mu_0$ at the end of each day, their variances $P_{00}$, and $\log L$ (0 with no reading). Do not change the input.
