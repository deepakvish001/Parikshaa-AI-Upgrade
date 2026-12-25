A call centre records every key that callers press, as one long string `s` of digits. The test phones on the floor are faulty: a faulty phone adds the same number `k` (from `0` to `9`) to **every** digit it records, and keeps only the last digit of the sum. With `k = 3`, the presses `8 9 0` are recorded as `1 2 3`.

The stretch of length `L` that starts at position `a` is the digits `s[a..a+L-1]`. Two stretches of the same length **match** if some `k` turns the first one into the second one.

For each of `q` questions `(a, b)`, **find the largest `L` for which the stretches of length `L` starting at `a` and at `b` both lie inside `s` and match.** Positions start at `1`. The two stretches may overlap.

Write the function `longestSame(s, queries)` (in Python and C: `longest_same`) that returns the answer of every question in order.
