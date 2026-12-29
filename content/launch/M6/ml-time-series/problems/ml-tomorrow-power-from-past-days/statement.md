Repair a feature builder for load forecasting: on old records the guesses look almost perfect, on a real tomorrow they are poor.

The row of day $t$ holds, in this order:

- for each `g` in `lags`, in the given order: the load `g` days before day $t$;
- the **mean** load of the `window` days **before** day $t$:

$$m_t = \frac{1}{w} \sum_{j=1}^{w} x_{t-j}$$

$x_t$ is the load of day $t$, $w$ is `window`, days count from 0. The **target** of the row is $x_t$ itself. A day gets a row only if all these past days exist.

**Find the mistake and repair `power_table(load, lags, window)`.** `load` is a 1-D array of whole or decimal numbers, `lags` a list of different whole numbers. **Return the table** (2-D, one row per day that has one, in order) **and the 1-D array of targets**. If no day has a row, both have 0 rows. Do not change the inputs.
