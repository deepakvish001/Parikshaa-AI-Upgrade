For Ganesh Utsav, the pandal committee of a lane in Pune hands out numbered tokens for the prasad line. The stamp kit is old: only two digit stamps still work, `d1` and `d2`. So a token number may use **only these two digits**, as many times as needed. For example, with the digits 3 and 7, the tokens in increasing order are `3, 7, 33, 37, 73, 77, 333, …`.

The committee has `t` questions. **For each question `k`, print the `k`-th smallest number whose digits are all `d1` or `d2`.**

Use a queue. Write the function `buildTokens(a, b, m)` (in Python and C: `build_tokens`), where `a < b` are the two digits, that returns the `m` smallest token numbers in increasing order. Note that the digits in the input can come in any order.

The answers grow fast: the 100000-th token has 16 digits. Use 64-bit integers (in JavaScript, where numbers are exact only up to `2^53`, use strings).
