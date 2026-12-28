A hostel's water pump writes down its load every hour. A high hour is often followed by another high one: the series carries an echo of itself. Measure the echo, turn it into weights, and use the weights to look ahead.

Let $x_0, \ldots, x_{n-1}$ be the loads, $\bar{x}$ their mean, and $p$ the `order`.

**1. Echo.** For $k = 0, 1, \ldots, p$ compare the series with itself moved by $k$ hours:

$$r_k = \frac{\sum_{t=k}^{n-1} (x_t - \bar{x})(x_{t-k} - \bar{x})}{\sum_{t=0}^{n-1} (x_t - \bar{x})^2}$$

The mean is always that of the whole series, and the lower sum always has all $n$ terms. So $r_0 = 1$.

**2. Weights.** Find $a_1, \ldots, a_p$ that solve these $p$ equations, one for each $k = 1, \ldots, p$:

$$\sum_{j=1}^{p} a_j \cdot r_{|k-j|} = r_k$$

**3. Forecast.** Each coming hour is the mean plus the weighted distances of the $p$ hours before it, the nearest hour with $a_1$:

$$\hat{x}_t = \bar{x} + \sum_{j=1}^{p} a_j (x_{t-j} - \bar{x})$$

For hours after the first coming one, use your own forecasts in place of the loads that are not known yet.

**Write `echo_forecast(load, order, steps)`.** `load` is a 1-D float array. Return three 1-D arrays: $r_1, \ldots, r_p$; then $a_1, \ldots, a_p$; then the `steps` forecasts. If **all loads are equal**, there is nothing to compare: every $r$ and every $a$ is 0, and each forecast is that load. Do not change the input.
