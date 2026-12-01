At the sports hostel in Patiala, every athlete keeps a running log: `a[1], ..., a[n]`, the kilometres run on each of `n` days in a row.

Coach Gill likes a number he calls **grit**. For a **stretch** of consecutive days `l..r` (with `l ≤ r`), the grit is

**grit(l..r) = (the smallest distance in the stretch) · (the total distance of the stretch)**

A stretch is only as strong as its weakest day, but every day adds to the total. To compare athletes, the coach adds up the grit of **every** stretch of the log.

**Print the sum of grit(l..r) over all stretches, modulo `1000000007`.**

Write the function `totalGrit(a)` (in Python and C: `total_grit`) that returns this number. A stretch can be one day. If two days of a stretch share the smallest distance, the stretch still has one grit score. There are about `5 · 10^9` stretches for `10^5` days, so adding them one by one is too slow; count each day's share with a stack and prefix sums.
