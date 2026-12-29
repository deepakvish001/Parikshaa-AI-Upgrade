Hourly loads par Yule-Walker equations se `order` $p$ wala autoregressive model fit karo aur aage forecast karo.

Loads $x_0, \ldots, x_{n-1}$, mean $\bar{x}$.

**1.** $k = 0, 1, \ldots, p$ ke liye:

$$r_k = \frac{\sum_{t=k}^{n-1} (x_t - \bar{x})(x_{t-k} - \bar{x})}{\sum_{t=0}^{n-1} (x_t - \bar{x})^2}$$

Mean poori series ka hai aur neeche wale jod mein saare $n$ terms, isliye $r_0 = 1$.

**2. Weights.** $a_1, \ldots, a_p$ nikaalo jo har $k = 1, \ldots, p$ ke liye ye solve karein:

$$\sum_{j=1}^{p} a_j \cdot r_{|k-j|} = r_k$$

**3. Forecast.**

$$\hat{x}_t = \bar{x} + \sum_{j=1}^{p} a_j (x_{t-j} - \bar{x})$$

Baad ke ghanton ke liye anjaan loads ki jagah apne forecasts use karo.

**`echo_forecast(load, order, steps)` likho.** `load` 1-D float array hai. **Teen 1-D arrays return karo:** $r_1, \ldots, r_p$; $a_1, \ldots, a_p$; `steps` forecasts. **Saare loads barabar** hon to har $r$ aur $a$ 0 aur har forecast wahi load. Input mat badalna.
