A flood has damaged `n` bridges. One repair team fixes **one bridge a day**, on days 1 to `n`, so every bridge is repaired once. The engineer has `m` rules. A rule `u v` says that bridge `u` must be repaired before bridge `v`, because the machines for `v` cross over `u`.

Your village needs bridge `x`. Any order that obeys all rules may be chosen.

**Find the earliest day and the latest day on which bridge `x` can be repaired. If no order obeys all the rules, return -1 for both.**

Write the function `turnRange(n, rules, x)` (in Python and C: `turn_range`).
