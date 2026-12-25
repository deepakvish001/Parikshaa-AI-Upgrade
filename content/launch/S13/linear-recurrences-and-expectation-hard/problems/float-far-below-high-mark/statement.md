A glass float moves in a tall column of liquid. The column has marks `0, 1, ..., n` from the bottom to the top. Every minute the float moves by one mark: from mark `i` it goes up to `i + 1` with probability `u[i] / (u[i] + v[i])`, else down to `i - 1`.

A small ring shows the **high mark**, the highest mark the float has reached so far. The float pushes the ring up when it goes above it, and the ring never comes down. The alarm rings and the experiment ends

- when the float is exactly `d` marks below the high mark, or
- when the float reaches mark `n`.

At the start the float is at mark `s`, and the high mark is also `s`.

**For each start `s = d, d + 1, ..., n - 1`, find the expected number of minutes until the alarm, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests this inverse exists.

Write the function `minutesUntilAlarm(n, d, up, down)` (in Python and C: `minutes_until_alarm`) that returns the `n - d` numbers.
