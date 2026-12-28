A town's power office wants to guess each day's load from the days before it. The guessing program needs a table with one row for each day.

The row of day $t$ holds, in this order:

- for each `g` in `lags`, in the given order: the load `g` days before day $t$;
- the **mean** load of the `window` days that come before day $t$:

$$m_t = \frac{1}{w} \sum_{j=1}^{w} x_{t-j}$$

Here $x_t$ is the load of day $t$, $w$ is `window`, and days count from 0. The **target** of the row is $x_t$ itself. A day gets a row only if all these past days exist, so the first days have none.

The starter already holds a program for this, but something is wrong. When the office tries it on old records, the guesses look almost perfect. When they use it for a real tomorrow, the guesses are poor.

**Find the mistake and repair `power_table(load, lags, window)`.** `load` is a 1-D array of whole or decimal numbers, `lags` is a list of different whole numbers. Return the table (a 2-D array, one row for each day that has one, days in order) and the 1-D array of targets. If no day has a row, both have 0 rows. Do not change the inputs.
