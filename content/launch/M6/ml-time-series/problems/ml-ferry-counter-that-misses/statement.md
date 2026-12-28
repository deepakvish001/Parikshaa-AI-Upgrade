A counter at a jetty counts people by a light beam. It is never exact, and on some days it is broken and gives nothing. The jetty master still wants a value for **every** day, and with it how unsure that value is.

Behind the counter two hidden numbers move from day to day: the true **level** and the **trend**, its daily change. Written as a column $z_t$ (level first, trend second), and with $F$ as the table with rows $(1, 1)$ and $(0, 1)$:

$$z_t = F z_{t-1} + w_t, \quad y_t = \text{level}_t + e_t$$

So the new level is the old level plus the trend, and the trend stays. The small shocks in $w_t$ have mean 0 and are independent: the one on the level has variance `shake`, the one on the trend has variance `bend`. The reading $y_t$ has an error $e_t$ with mean 0 and variance `noise`. All errors are normal.

What we believe is a mean $\mu$ (2 numbers: $\mu_0$ for the level, $\mu_1$ for the trend) and a covariance table $P$ (2 by 2). **Before the reading of day 0**, $\mu = (\text{level0}, \text{trend0})$ and $P$ has `spread` in both places on its diagonal and 0 elsewhere. Each step below replaces both; a prime marks the new value, which the next step then uses.

**1. Move**, on every day but day 0, also when the counter is broken. $Q$ has `shake` and `bend` on its diagonal and 0 elsewhere:

$$\mu' = F \mu, \quad P' = F P F^\top + Q$$

**2. Correct**, only on a day with a reading. With $v = y_t - \mu_0$ (the surprise), $s = P_{00} + \text{noise}$ (its variance) and $k = P_{:,0} / s$ (the first column of $P$ over $s$):

$$\mu' = \mu + k \cdot v, \quad P' = P - s \cdot k k^\top$$

**How well the model fits.** Each reading adds the log of the normal density of its surprise, with the natural log. A broken day adds nothing:

$$\log L = -\frac{1}{2} \sum_{\text{readings}} \left( \log(2 \pi s) + \frac{v^2}{s} \right)$$

**Write `follow_counter(readings, level0, trend0, spread, shake, bend, noise)`.** `readings` is a 1-D float array; a broken day is `np.nan`. Return three things: a float array with the believed level $\mu_0$ at the end of each day, a float array with its variance $P_{00}$ at the end of each day, and $\log L$ (0 if there is no reading at all). Do not change the input.
