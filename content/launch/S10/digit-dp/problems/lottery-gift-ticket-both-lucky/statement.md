Count the numbers `x` in a range such that both `x` and `x + k` are lucky.

- A number is **lucky** if the sum of its digits is divisible by `m`.
- Ticket `x` comes with a gift ticket `x + k`.

**Count the tickets `x` from `lo` to `hi` such that both `x` and `x + k` are lucky.** The number `x + k` may be larger than `hi`.

Write the function `luckyPairs(lo, hi, k, m)` (in Python and C: `lucky_pairs`) that returns this count.
