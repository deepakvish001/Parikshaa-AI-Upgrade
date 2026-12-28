A housing society notes its electricity use every day. Three things are mixed in each number: a slow level, a rhythm that repeats every `period` days, and what is left. The society wants to see them apart.

Let $x_t$ be the use of day $t$, with days from 0, $p$ the `period`, and $h = \lfloor p / 2 \rfloor$. Only the **inner days** $t = h, \ldots, n - 1 - h$ are split, because the level needs $h$ days on both sides.

**1. Level.** If $p$ is odd, it is the mean of the $p$ days around day $t$:

$$T_t = \frac{1}{p} \sum_{j=-h}^{h} x_{t+j}$$

If $p$ is even, $p + 1$ days are used and the two days at the ends count only half:

$$T_t = \frac{1}{p} \left( \frac{x_{t-h}}{2} + \sum_{j=-h+1}^{h-1} x_{t+j} + \frac{x_{t+h}}{2} \right)$$

**2. Rhythm.** Day $t$ has the **place** $t \bmod p$. For each place, take the mean of $x_t - T_t$ over all inner days with that place. Then subtract the mean of these $p$ numbers from each of them, so that they sum to 0. Call the results $S_0, \ldots, S_{p-1}$.

**3. Leftover.** $R_t = x_t - T_t - S_{t \bmod p}$ for each inner day.

**Write `split_layers(use, period)`.** `use` is a 1-D float array. Return the level (one value for each inner day, in order), the rhythm (`period` values, place 0 first) and the leftover (one value for each inner day). Do not change the input.
