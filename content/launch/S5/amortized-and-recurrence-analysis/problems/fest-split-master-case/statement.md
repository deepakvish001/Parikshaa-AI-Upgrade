Priya runs the algorithms club of her college, and before the coding fest she gives every member a page of **recurrences**. Each one has the shape

```text
T(n) = a · T(n / b) + n^d
```

It describes a function that does `n^d` work of its own, then calls itself `a` times on inputs that are `b` times smaller. Draw the recursion tree: level `i` has `a^i` calls, each on size `n / b^i`, so the whole level does `n^d · (a / b^d)^i` work. Everything depends on one comparison:

- if `a < b^d`, the levels get **smaller** as we go down, and the top call does most of the work. Print `ROOT`.
- if `a = b^d`, **every level does the same** work `n^d`. Print `EVEN`.
- if `a > b^d`, the levels get **bigger** as we go down, and the leaves do most of the work. Print `LEAVES`.

For example, merge sort has `a = 2`, `b = 2`, `d = 1`: `2 = 2^1`, so `EVEN`. The recurrence `T(n) = 8 · T(n / 2) + n^2` has `8 > 2^2 = 4`, so `LEAVES`.

You get `t` recurrences. **For each one, print `ROOT`, `EVEN` or `LEAVES`.**

Write a function `compareWithPower(a, b, d)` (in Python and C: `compare_with_power`) that returns `-1` if `a < b^d`, `0` if `a = b^d` and `1` if `a > b^d`.

Be careful: `a` and `b` can be as big as `10^18` and `d` as big as `60`, so `b^d` can have more than a thousand digits. It does not fit in any integer type, and a `double` or a logarithm does not keep enough digits to tell `a = b^d` from `a = b^d - 1`. The answer must be exact.
