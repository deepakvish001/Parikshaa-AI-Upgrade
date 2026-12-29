After each new number, report the `k`-th largest of all numbers so far.

Every finished reading session is sent in with the number of pages read. The **prize line** is the `k`-th largest page number among all sessions sent so far. Two sessions with equal pages count as two.

**Write the class `PrizeLine`:** the constructor takes `k`, and `add(p)` records a session of `p` pages and returns the prize line now, or `-1` if fewer than `k` sessions have been sent.

The program prints one answer for each session. In C, write `prize_new` and `prize_add`.
