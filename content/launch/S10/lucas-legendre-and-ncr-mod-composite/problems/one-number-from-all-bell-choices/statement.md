Multiply all of `C(n, 0) · C(n, 1) · … · C(n, n)` and split off the powers of the prime `p`.

`C(n, k)` is the number of ways to choose `k` bells out of `n`. Let

`R = C(n, 0) · C(n, 1) · … · C(n, n)`

Given a prime `p` and a number `e`, write `R = p^E · M`, where `p` does not divide `M`.

**Return `E`, and the remainder of `M` modulo `p^e`.**

Write the function `productRow(n, p, e)` (in Python and C: `product_row`).
