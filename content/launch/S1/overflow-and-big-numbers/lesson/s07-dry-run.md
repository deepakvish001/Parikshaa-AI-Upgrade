**Example 4: seconds in many days.** Input `100000`. Follow the slider and stop at the **check** step: that is the step to do in your head for every problem.

| Step | days | perDay | total |
|---|---|---|---|
| read | 100000 | – | – |
| `perDay = 86400` | 100000 | 86400 | – |
| check: 100000 × 86400 | 100000 | 86400 | needs 64-bit |
| `total = days * perDay` | 100000 | 86400 | 8640000000 |

If `perDay` were an `int`, `days * perDay` would be done in `int` and overflow, and the output would be wrong even with `long long total`.
