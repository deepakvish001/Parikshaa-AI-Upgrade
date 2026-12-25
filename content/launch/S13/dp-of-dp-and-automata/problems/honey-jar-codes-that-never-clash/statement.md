A honey farm gives every jar a **code** `x`, a positive whole number without zeros in front. The seal under the jar shows the number `p · x`, where `p` is fixed for the whole farm.

The code and the seal are printed one above the other, with the units digits in the same column. The two numbers **clash** in a place (units, tens, hundreds, ...) if `x` has a digit in this place and `p · x` has the same digit there. Only the places that `x` has are compared; the seal may have more digits in front.

A code is **good** if it does not clash in any place. For example, for `p = 2` the code `13` is good: the seal is `26`, and `1 ≠ 2`, `3 ≠ 6`. The code `103` is not good, because its seal `206` has the same tens digit `0`.

The farm uses the good codes in increasing order. **Find the `q`-th smallest good code**, or print `-1` if there are fewer than `q` good codes.

Write the function `kthCode(p, q)` (in Python and C: `kth_code`) that returns the code as a string of digits, or `"-1"`.
