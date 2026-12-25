A lottery gives a free gift: whoever holds ticket number `x` also gets ticket number `x + k`.

A number is **lucky** if the sum of its digits is divisible by `m`.

**Count the tickets `x` from `lo` to `hi` such that both `x` and its gift `x + k` are lucky.** The gift ticket may be larger than `hi`.

Write the function `luckyPairs(lo, hi, k, m)` (in Python and C: `lucky_pairs`) that returns this count.
