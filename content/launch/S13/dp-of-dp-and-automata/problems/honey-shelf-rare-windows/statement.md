**Add up the number of rare windows over all `k^n` shelves**, modulo `1000000007`.

- A shelf is a row of `n` jars. Each jar holds one of `k` kinds of honey.
- A **window** is a group of `m` jars that stand next to each other. A shelf has `n - m + 1` windows, one for each start.
- Two windows look the same if their kinds are equal jar by jar, from left to right. Windows may overlap.
- A window is **rare** if no other window of the same shelf looks the same.

Write the function `rareWindows(n, m, k)` (in Python and C: `rare_windows`) that returns this sum.
