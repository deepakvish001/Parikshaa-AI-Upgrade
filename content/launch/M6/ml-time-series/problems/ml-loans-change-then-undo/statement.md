A library lends more books on some weekdays than on others, and a little more every week. It is easier to guess such a series after this weekly rhythm and the steady growth are taken out.

Let $y_t$ be the loans of day $t$, with days from 0, and $m$ the length of the rhythm, called `season`. First compare each day with the same day one season before. Then compare that gap with the gap of the day before:

$$g_t = y_t - y_{t-m} \quad (t \ge m)$$

$$c_t = g_t - g_{t-1} \quad (t \ge m + 1)$$

Someone has already guessed the next values of $c$: `coming[0]` is the guess for the first day after the last known one, `coming[1]` for the day after that, and so on. Nobody can read these as loans, so they must be turned back.

**Write `change_and_back(loans, season, coming)`.** `loans` is a 1-D array of `n` whole numbers and `coming` a 1-D float array. Return two 1-D float arrays:

1. all the values $c_t$ of the known days, in order (none when `n` is `season + 1`);
2. the loans of the coming days that give exactly the changes in `coming` when the two steps above are done on the longer series.

A coming day may lie more than one season ahead. Then the day one season before it is a coming day too, and its value is the one you worked out. Do not round, do not cut off negative values, and do not change the inputs.
