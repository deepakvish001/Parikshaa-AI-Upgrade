A bank has given out `n` tokens. Token `i` has the number `x[i]`, and several tokens may have the same number. Some group of the tokens comes to the counter together. The teller serves two people at once if their token numbers differ by at most `gap`. Each token can be in only one such pair, and the teller always makes **as many pairs as possible**.

**Add up the number of pairs over all `2^n` possible groups of tokens.** The empty group counts too and has `0` pairs. Two groups are different if they use different tokens, even with equal numbers. Print the sum modulo `1000000007`.

Write the function `totalPairs(x, gap)` (in Python and C: `total_pairs`).
