Split daily electricity use into a slow level, a rhythm repeating every `period` days, and what is left.

Let $x_t$ be the use of day $t$, with days from 0, $p$ the `period`, and $h = \lfloor p / 2 \rfloor$. Only **inner days** $t = h, \ldots, n - 1 - h$ are split.

**1. Level.** For odd $p$:

$$T_t = \frac{1}{p} \sum_{j=-h}^{h} x_{t+j}$$

For even $p$, $p + 1$ days with the end two counting half:

$$T_t = \frac{1}{p} \left( \frac{x_{t-h}}{2} + \sum_{j=-h+1}^{h-1} x_{t+j} + \frac{x_{t+h}}{2} \right)$$

**2. Rhythm.** Day $t$ has **place** $t \bmod p$. For each place take the mean of $x_t - T_t$ over its inner days; then subtract the mean of these $p$ numbers from each, so they sum to 0: $S_0, \ldots, S_{p-1}$.

**3. Leftover.** $R_t = x_t - T_t - S_{t \bmod p}$ for each inner day.

**Write `split_layers(use, period)`.** `use` is a 1-D float array. **Return the level** (one per inner day, in order), **the rhythm** (`period` values, place 0 first) **and the leftover** (one per inner day). Do not change the input.
