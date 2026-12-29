Choose the cooking order on one tawa so that the last friend finishes eating as early as possible.

There are `n` friends. Friend `i`'s plate needs `c[i]` minutes on the tawa, and they eat it in `e[i]` minutes. Plates are cooked **one at a time** from minute 0, with no break. A friend starts eating as soon as their plate is off, so if it comes off at `T` they finish at `T + e[i]`. Friends eat in parallel.

There are `t` evenings. **For each, print the earliest minute at which everyone has finished eating.**

Write `finishTime(cook, eat)` (in Python and C: `finish_time`). An evening has up to `10^5` friends, so trying every order is too slow.
