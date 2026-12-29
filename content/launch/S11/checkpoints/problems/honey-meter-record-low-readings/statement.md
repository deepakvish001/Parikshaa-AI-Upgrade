Find how many record days a rolling meter has, and which is the last one.

- The meter shows a whole number from `0` to `m - 1`.
- On day `0` it shows `b`. Each following day it grows by `a`, and when it reaches `m` or more, `m` is subtracted. So on day `t` it shows `(b + a·t) mod m`.
- A day is a **record day** if its reading is **strictly lower** than the readings of all earlier days. Day `0` is always a record day.
- The meter is watched on days `0, 1, ..., N - 1`.

You must answer `T` independent lines.

Write the function `recordLows(N, m, a, b)` (in Python and C: `record_lows`). **Return the number of record days and the last record day for one line.**
