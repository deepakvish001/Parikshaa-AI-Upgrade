Find the `k`-th positive number, in base `b`, that does not use the digit `d`. The digits are `0` to `b - 1`. The tokens are all **positive** numbers whose base `b` form has no digit `d`, in increasing order. No token has a leading zero.

**Find the `k`-th token, written in base `b`.**

For example, with `b = 10` and `d = 0` the tokens are 1, 2, ..., 9, 11, 12, ... so the 10th token is `11`.

Write the function `tokenNumber(b, d, k)` (in Python and C: `token_number`) that returns the token as a string of digits.
