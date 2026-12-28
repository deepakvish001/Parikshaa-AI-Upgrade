A drop of ink spreads in water. We know where a grain was at the start and where it is today. Where was it **yesterday**? Nobody can say exactly, but the answer is a bell curve, and a model that repairs photos is trained to hit its middle.

A clean photo is $x_0$. On day $t$ (from 1 to `T`) every number is weakened a little and gets fresh noise:

$$x_t = \sqrt{1 - \beta_t} \cdot x_{t-1} + \sqrt{\beta_t} \cdot \epsilon_t$$

$\beta_t$ is the part of the strength lost on day $t$, and $\epsilon_t$ is noise from a bell curve with mean 0 and variance 1, new for every number and every day.

Now $x_0$ and $x_t$ are known and the days between them are not. Then each number of $x_{t-1}$ follows a bell curve of its own. **Work out its mean and its variance.** The variance is the same for all numbers of a photo.

On day 1 yesterday *is* the start: the mean is $x_0$ and the variance is exactly 0. Its logarithm would be minus infinity, so there is a rule for the **safe log variance**, with natural logarithms:

- on day 2 and later it is the log of the variance;
- on day 1 it is the value that belongs to day 2 of the same betas;
- if `T` is 1, it is $\log \beta_1$.

**Write `yesterday(today, start, days, betas)`.** `today` ($x_t$) and `start` ($x_0$) are float arrays of shape `(N, D)`, one photo in each row. `days` is an integer array of shape `(N,)`: every photo has its own day from 1 to `T`. `betas` has shape `(T,)`, and `betas[0]` belongs to day 1. Return the means, shape `(N, D)`, the variances, shape `(N,)`, and the safe log variances, shape `(N,)`.

A beta can be as small as $10^{-12}$, and the answers must be right there too.
