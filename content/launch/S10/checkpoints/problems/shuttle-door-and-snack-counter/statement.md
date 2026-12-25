Kavya waits in the airport lounge. Minutes are numbered `0, 1, 2, ...`.

- The shuttle bus stands at the lounge door in the first `u` minutes of every block of `a` minutes. So it is there at minute `t` when `t mod a < u`.
- The snack counter is open in the first `v` minutes of every block of `b` minutes. So it is open at minute `t` when `t mod b < v`.

A minute is **lucky** if the bus is at the door and the counter is open.

**Find the `k`-th lucky minute.** Minute `0` is always the first lucky minute.

Write the function `luckyMinute(a, u, b, v, k)` (in Python and C: `lucky_minute`).
