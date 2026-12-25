A strange tower clock has `p` hours on its dial, and every hour has `p` minutes, where `p` is an odd prime. So one full turn is `p·p` minutes. At the start the clock shows hour `0`, minute `0`.

For a question `(n, k)`, the keeper moves the clock forward by exactly `C(n, k)` minutes, starting from hour `0`, minute `0`. Here `C(n, k)` is the number of ways to choose `k` things out of `n`.

**For every question, find the hour and the minute that the clock then shows.**

Write the function `clockReadings(p, queries)` (in Python and C: `clock_readings`) that returns, for each pair `(n, k)`, the hour `h` and the minute `m`, both from `0` to `p − 1`. All questions use the same clock.
