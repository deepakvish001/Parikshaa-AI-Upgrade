Tokens may use **only the two digits** `d1` and `d2`, as many times as needed. With 3 and 7 they are, in increasing order, `3, 7, 33, 37, 73, 77, 333, …`. **For each of `t` questions `k`, print the `k`-th smallest such number.**

Use a queue. Write the function `buildTokens(a, b, m)` (in Python and C: `build_tokens`), where `a < b` are the two digits, that returns the `m` smallest numbers in increasing order. The digits in the input can come in any order.

The 100000-th token has 16 digits: use 64-bit integers (in JavaScript, exact only up to `2^53`, use strings).
