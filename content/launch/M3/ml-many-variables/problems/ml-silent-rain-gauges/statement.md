A district has `d` rain gauges. After every storm some of them are silent, and it is a different set each day. The office wants a number for every silent gauge, and it wants to know how far to trust it.

Long records give the mean $\mu$ of the gauges (`d` numbers) and their covariance matrix $\Sigma$ (`d` by `d`), where $\Sigma_{ij}$ is the covariance of gauges $i$ and $j$. We take the rain of one day as a draw from the Gaussian with this mean and covariance, that is, from the density

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Now look at one day. The gauges that reported are **known**. For each silent gauge $j$ the office wants two numbers, given **all** the known gauges of that day:

- the mean of $x_j$, which fills the gap;
- the variance of $x_j$, which is what is still unsure about it. The other silent gauges stay unknown: they are not held at any value.

**Write `fill_silent(X, mean, cov)`.** `X` is a 2-D float array, one row a day and one column a gauge, with `nan` where a gauge is silent. Return two arrays of the shape of `X`:

- `filled`: the known values as they are, and the mean in place of each `nan`;
- `unsure`: the variance for each silent gauge, and `0` for each known one.

On a day when no gauge reported, nothing is learned: the mean is $\mu_j$ and the variance is $\Sigma_{jj}$. Do not change the inputs.

The program around your function reads the cases and prints the results.
