A science club of `k` students is formed from `n` students. In it, `d` members get a **named post** (first, second, and so on, all different) and the other `k − d` are **plain members** with no post. **Find the number of different clubs**, modulo `1000000007`.

- Two clubs are different if the set of students differs, or some post is held by a different student.
- The order in which plain members are written does not matter.
- A student holds only one place.
- If `k` is larger than `n`, no club can be formed.

Write the function `countClubs(n, k, d)` (in Python and C: `count_clubs`).
