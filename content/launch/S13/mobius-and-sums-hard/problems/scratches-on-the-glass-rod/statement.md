A chemist has a glass rod of length `1`. She scratches it in `n` rounds. In round `k`, for `k = 1, 2, ..., n`, she divides the whole rod into `k` equal parts and makes a scratch at every point between two parts. If a point already has a scratch, nothing changes there. Round `1` makes no scratch.

Then she breaks the rod at every scratch.

It turns out that the length of every piece is `1 / f` for some whole number `f`. We call `f` the **fineness** of the piece.

**Find the sum of the fineness of all pieces, modulo `998244353`.**

For example, with `n = 3` the scratches are at `1/3`, `1/2` and `2/3`. The pieces have lengths `1/3`, `1/6`, `1/6` and `1/3`, so the sum is `3 + 6 + 6 + 3 = 18`.

Write the function `sumOfFineness(n)` (in Python and C: `sum_of_fineness`) that returns this sum modulo `998244353`.
