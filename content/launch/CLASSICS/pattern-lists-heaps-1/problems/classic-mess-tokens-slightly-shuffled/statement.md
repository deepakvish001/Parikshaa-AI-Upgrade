Sort `n` token numbers that are already almost in order: **every one is at most `k` places away from the place it would have in the sorted list.** `n` can be large, and `k` can be in the thousands.

**Sort the slips in increasing order of token number.** The same number may appear on more than one slip; then it is printed as many times as it appears.

Write the function `sortNearly(n, k, tokens)` (in Python and C: `sort_nearly`) that sorts the tokens. An answer that does about `n · log k` work is expected.
