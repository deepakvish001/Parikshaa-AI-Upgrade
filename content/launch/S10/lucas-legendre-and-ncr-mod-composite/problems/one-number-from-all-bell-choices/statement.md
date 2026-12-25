A temple has `n` bells. For each `k` from `0` to `n`, the priest counts the ways to choose `k` bells to ring together. That count is `C(n, k)`. Then he multiplies all these counts into one huge number:

`R = C(n, 0) · C(n, 1) · … · C(n, n)`

A prime `p` and a number `e` are given. Write `R = p^E · M`, where `p` does not divide `M`.

**Find `E`, and the remainder of `M` modulo `p^e`.**

Write the function `productRow(n, p, e)` (in Python and C: `product_row`) that returns `E` and that remainder.
