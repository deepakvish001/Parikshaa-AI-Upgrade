**Find the sum of the fineness of all pieces, modulo `998244353`.** A glass rod has length `1`. In round `k`, for `k = 1, 2, ..., n`, the whole rod is divided into `k` equal parts and scratched at every point between two parts. A point already scratched stays as it is. Round `1` makes no scratch. Then the rod is broken at every scratch.

Every piece has length `1 / f` for a whole number `f`, called its **fineness**.

With `n = 3` the scratches are at `1/3`, `1/2` and `2/3`. The pieces have lengths `1/3`, `1/6`, `1/6`, `1/3`, so the sum is `3 + 6 + 6 + 3 = 18`.

Write `sumOfFineness(n)` (in Python and C: `sum_of_fineness`) that returns this sum modulo `998244353`.
