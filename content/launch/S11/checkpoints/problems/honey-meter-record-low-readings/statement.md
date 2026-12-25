A honey filling line has a meter that rolls over. It only shows a whole number from `0` to `m - 1`.

On day `0` the meter shows `b`. Every following day it grows by `a`, and whenever it reaches `m` or more, `m` is subtracted. So on day `t` it shows `(b + a·t) mod m`.

The manager writes down a day as a **record day** if the reading of that day is **strictly lower** than the readings of all earlier days. Day `0` has no earlier day, so it is always a record day.

The meter is watched on the days `0, 1, ..., N - 1`. **Find how many record days there are, and which day is the last record day.** You have to answer `T` such independent lines.

Write the function `recordLows(N, m, a, b)` (in Python and C: `record_lows`) that returns these two numbers for one line.
