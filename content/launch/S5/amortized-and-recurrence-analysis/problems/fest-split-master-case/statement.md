For each recurrence `T(n) = a · T(n / b) + n^d`, say which part of its recursion tree does the most work.

```text
T(n) = a · T(n / b) + n^d
```

Level `i` of the tree has `a^i` calls, each on size `n / b^i`, so the level does `n^d · (a / b^d)^i` work. So:

- if `a < b^d`, levels get **smaller** going down and the top call does most. Print `ROOT`.
- if `a = b^d`, **every level does the same** work `n^d`. Print `EVEN`.
- if `a > b^d`, levels get **bigger** and the leaves do most. Print `LEAVES`.

For example, merge sort has `a = 2`, `b = 2`, `d = 1`: `2 = 2^1`, so `EVEN`. `T(n) = 8 · T(n / 2) + n^2` has `8 > 2^2 = 4`, so `LEAVES`.

You get `t` recurrences. **For each one, print `ROOT`, `EVEN` or `LEAVES`.**

Write a function `compareWithPower(a, b, d)` (in Python and C: `compare_with_power`) that returns `-1` if `a < b^d`, `0` if `a = b^d` and `1` if `a > b^d`.

`a` and `b` can be `10^18` and `d` up to `60`, so `b^d` can have more than a thousand digits. It fits no integer type, and a `double` or a logarithm cannot tell `a = b^d` from `a = b^d - 1`. The answer must be exact.
