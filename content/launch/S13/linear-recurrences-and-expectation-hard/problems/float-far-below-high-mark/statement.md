**For each start `s = d, d + 1, ..., n - 1`, find the expected number of minutes until the alarm, modulo `998244353`.**

A float moves on marks `0, 1, ..., n`. Every minute it moves one mark: from mark `i` up to `i + 1` with probability `u[i] / (u[i] + v[i])`, else down to `i - 1`.

The **high mark** is the highest mark reached so far; it never comes down. The alarm rings and the experiment ends

- when the float is exactly `d` marks below the high mark, or
- when the float reaches mark `n`.

At the start the float is at `s`, and the high mark is also `s`.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `minutesUntilAlarm(n, d, up, down)` (in Python and C: `minutes_until_alarm`) that returns the `n - d` numbers.
