For every gate, find the smallest and the largest turn number it can get.

- There are `n` gates and `m` rules. A rule `u v` means: gate `u` is opened before gate `v`.
- The rules have no circle.
- The keeper opens one gate at a time, so every gate gets a **turn number** from `1` to `n`.
- Many opening orders may obey the rules, and a gate may get a different turn in each.

**For every gate, give the smallest and the largest turn number it can get in an order that obeys all rules.** Each gate is judged on its own.

Write the function `turnRange(n, rules)` (in Python and C: `turn_range`) that returns, for every gate, the two numbers.
