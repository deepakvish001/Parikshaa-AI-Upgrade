For each `(n, k)`, find `C(n, k)` modulo `p·p`, shown as hours and minutes.

`p` is an odd prime, and `C(n, k)` is the number of ways to choose `k` things out of `n`. A clock has `p` hours, and every hour has `p` minutes. So one full turn is `p·p` minutes.

The clock starts at hour `0`, minute `0`, and is moved forward by exactly `C(n, k)` minutes.

**For every question, return the hour and the minute then shown.**

Write the function `clockReadings(p, queries)` (in Python and C: `clock_readings`) that returns, for each pair `(n, k)`, the hour `h` and the minute `m`, both from `0` to `p − 1`. All questions use the same clock.
