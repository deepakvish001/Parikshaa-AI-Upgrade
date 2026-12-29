Difference a series of daily library loans (seasonal, then first), and turn predicted differences back into loans.

Let $y_t$ be the loans of day $t$, from 0, and $m$ the `season`:

$$g_t = y_t - y_{t-m} \quad (t \ge m)$$

$$c_t = g_t - g_{t-1} \quad (t \ge m + 1)$$

`coming` holds guesses of the next values of $c$: `coming[0]` for the first day after the last known one, `coming[1]` for the next, and so on.

**Write `change_and_back(loans, season, coming)`.** `loans` is a 1-D array of `n` whole numbers, `coming` a 1-D float array. **Return two 1-D float arrays:**

1. all values $c_t$ of the known days, in order (none when `n` is `season + 1`);
2. the loans of the coming days that give exactly the changes in `coming` when the two steps above are done on the longer series.

A coming day may lie more than one season ahead; then the day one season before it is a coming day too, with the value you worked out. Do not round, do not cut off negative values, do not change the inputs.
