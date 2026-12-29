**Find the earliest day and the latest day on which bridge `x` can be repaired. If no order obeys all the rules, return -1 for both.**

- There are `n` bridges. One team fixes **one bridge a day**, on days 1 to `n`, so every bridge is repaired once.
- There are `m` rules. A rule `u v` says bridge `u` must be repaired before bridge `v`.
- Any order that obeys all rules may be chosen.

Write `turnRange(n, rules, x)` (in Python and C: `turn_range`).
