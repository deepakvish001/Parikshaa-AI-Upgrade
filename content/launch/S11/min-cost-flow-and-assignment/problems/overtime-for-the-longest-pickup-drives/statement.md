There are `n` drivers and `n` actors, and if driver `i` picks up actor `j` the drive takes `t[i][j]` minutes. **Choose who picks up whom so that the bill is as small as possible, and find that bill.**

- Every driver picks up exactly one actor, and every actor is picked up once.
- Overtime is paid only for the **`k` longest drives**. The bill is the sum of those `k` times. The other drives cost nothing.

Write the function `leastOvertime(n, k, t)` (in Python and C: `least_overtime`) that returns the bill.
