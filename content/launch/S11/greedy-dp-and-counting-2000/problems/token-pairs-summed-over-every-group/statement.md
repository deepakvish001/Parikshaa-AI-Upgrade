There are `n` tokens, token `i` with number `x[i]`; several may share a number. Some group of tokens comes together. Two people can be served at once if their numbers differ by at most `gap`. Each token is in at most one pair, and **as many pairs as possible** are always made.

**Add up the number of pairs over all `2^n` possible groups.** The empty group counts too and has `0` pairs. Groups are different if they use different tokens, even with equal numbers. Print the sum modulo `1000000007`.

Write the function `totalPairs(x, gap)` (in Python and C: `total_pairs`).
