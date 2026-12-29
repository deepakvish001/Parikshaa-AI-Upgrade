You get `p`, `q`, a digit `d` and `k`. **Count how many of the first `k` digits after the decimal point of `p / q` are equal to the digit `d`.**

- The value is exactly `p / q`: nothing is rounded.
- The digits after the point never end. If the division finishes early, all later digits are `0`.
- Digits before the point are not counted.

Write the function `countDigit(p, q, d, k)` (in Python and C: `count_digit`) that returns the count.
