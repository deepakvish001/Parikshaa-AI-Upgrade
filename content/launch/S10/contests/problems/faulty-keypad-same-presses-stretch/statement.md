Find how long two stretches of a digit string can be while still matching after a shift.

- `s` is a string of digits.
- A **shift** adds the same number `k` (from `0` to `9`) to every digit and keeps only the last digit of each sum. With `k = 3`, `8 9 0` becomes `1 2 3`.
- The stretch of length `L` at position `a` is the digits `s[a..a+L-1]`. Two stretches of equal length **match** if some `k` turns the first into the second.

For each of `q` questions `(a, b)`, **find the largest `L` for which the stretches of length `L` starting at `a` and at `b` both lie inside `s` and match.** Positions start at `1`. The stretches may overlap.

Write the function `longestSame(s, queries)` (in Python and C: `longest_same`) that returns the answers in order.
