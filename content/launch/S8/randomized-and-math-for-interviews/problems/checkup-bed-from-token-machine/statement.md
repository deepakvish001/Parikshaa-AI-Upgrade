A hospital gives free check-ups to beds chosen by luck, from bed `1` to bed `n`. The only random tool is a token machine that shows a number from `1` to `m`. Every bed must have the same chance.

The rule is fixed. Let `k` be the smallest number with `m^k ≥ n`. Take the next `k` tokens and read them as a number in base `m`: each digit is `token - 1`, and the first token is the biggest digit. So the value lies from `0` to `m^k - 1`.

Let `limit` be the largest multiple of `n` that is not more than `m^k`. If `value < limit`, the bed `value % n + 1` is chosen. Otherwise the whole group of `k` tokens is thrown away. Go on until fewer than `k` tokens are left.

**Find all the beds chosen, in order.**

Write the function `drawBeds(m, n, tokens)` (in Python and C: `draw_beds`) that returns them.
