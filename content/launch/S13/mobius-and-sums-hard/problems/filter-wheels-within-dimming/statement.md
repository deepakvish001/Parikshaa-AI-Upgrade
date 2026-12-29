**Count the different wheels with `k` slots whose product of strengths is at most `n`, modulo `10^9 + 7`.**

A wheel has `k` slots in a circle, each with one filter. A filter's **strength** is a whole number at least `1`: strength `s` makes light `s` times weaker (`1` is clear glass). Light passes all `k` filters, so the wheel weakens it by the **product** of all strengths.

Two wheels are **the same** if one can be turned into the other. A wheel cannot be flipped.

For `k = 3` and `n = 4` there are `5` wheels: `1 1 1`, `1 1 2`, `1 1 3`, `1 1 4` and `1 2 2`.

Write `countWheels(k, n)` (in Python and C: `count_wheels`) that returns this number.
