Given a clean photo $x_0$ and its noisy version $x_t$, find the Gaussian distribution of the day before, $x_{t-1}$.

**Write `yesterday(today, start, days, betas)`.** `today` ($x_t$) and `start` ($x_0$) are float arrays `(N, D)`, one photo per row. `days` `(N,)`: each photo's day from 1 to `T`. `betas` `(T,)`, `betas[0]` for day 1.

Each day:

$$x_t = \sqrt{1 - \beta_t} \cdot x_{t-1} + \sqrt{\beta_t} \cdot \epsilon_t$$

with $\epsilon_t$ fresh normal noise (mean 0, variance 1) for every number and day. **Work out the mean and variance** of each number of $x_{t-1}$, given $x_0$ and $x_t$. The variance is the same for all numbers of a photo.

On day 1 the mean is $x_0$ and the variance exactly 0.

**Safe log variance** (natural log):

- day 2 and later: log of the variance;
- day 1: the value that belongs to day 2 of the same betas;
- if `T` is 1, it is $\log \beta_1$.

**Return the means `(N, D)`, the variances `(N,)` and the safe log variances `(N,)`.** A beta can be as small as $10^{-12}$, and answers must be right there too.
