Fill missing gauge values with their Gaussian conditional mean, and report the conditional variance.

`d` gauges have mean $\mu$ and covariance $\Sigma$; a day's rain is Gaussian:

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Each day some gauges are silent; the others are **known**. For each silent gauge $j$, given **all** known gauges that day:

- the mean of $x_j$ (fills the gap);
- the variance of $x_j$. Other silent gauges stay unknown, not fixed to any value.

**Write `fill_silent(X, mean, cov)`.** `X` is a 2-D float array, days by gauges, with `nan` for silent.

**Return two arrays of the shape of `X`:**

- `filled`: known values unchanged, the mean in place of each `nan`;
- `unsure`: the variance for each silent gauge, `0` for each known one.

With no gauge reporting, the mean is $\mu_j$ and the variance $\Sigma_{jj}$. Do not change the inputs. The surrounding program reads the cases and prints the results.
