Fit an autoregressive model of `order` $p$ to hourly loads with the Yule-Walker equations and forecast ahead.

Loads $x_0, \ldots, x_{n-1}$, mean $\bar{x}$.

**1.** For $k = 0, 1, \ldots, p$:

$$r_k = \frac{\sum_{t=k}^{n-1} (x_t - \bar{x})(x_{t-k} - \bar{x})}{\sum_{t=0}^{n-1} (x_t - \bar{x})^2}$$

The mean is that of the whole series and the lower sum has all $n$ terms, so $r_0 = 1$.

**2. Weights.** Find $a_1, \ldots, a_p$ solving, for each $k = 1, \ldots, p$:

$$\sum_{j=1}^{p} a_j \cdot r_{|k-j|} = r_k$$

**3. Forecast.**

$$\hat{x}_t = \bar{x} + \sum_{j=1}^{p} a_j (x_{t-j} - \bar{x})$$

For later hours use your own forecasts for unknown loads.

**Write `echo_forecast(load, order, steps)`.** `load` is a 1-D float array. **Return three 1-D arrays:** $r_1, \ldots, r_p$; $a_1, \ldots, a_p$; the `steps` forecasts. If **all loads are equal**, every $r$ and $a$ is 0 and each forecast is that load. Do not change the input.
