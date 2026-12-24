A reading app runs a contest. Every finished reading session is sent in with the number of pages read. The `k` best sessions win a prize, and the app shows the **prize line**: the `k`-th largest page number among all sessions sent so far. Two sessions with equal pages count as two.

**Write the class `PrizeLine`:** the constructor takes `k`, and `add(p)` records a session of `p` pages and returns the prize line now, or `-1` if fewer than `k` sessions have been sent. The program prints one answer for each session. In C, write `prize_new` and `prize_add`.
