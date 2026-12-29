Find the `k`-th minute at which the bus is at the door and the counter is open.

- Minutes are `0, 1, 2, ...`.
- The bus is at the door at minute `t` when `t mod a < u`.
- The counter is open at minute `t` when `t mod b < v`.
- A minute is **lucky** if both hold.

**Find the `k`-th lucky minute.** Minute `0` is always the first.

Write the function `luckyMinute(a, u, b, v, k)` (in Python and C: `lucky_minute`).
