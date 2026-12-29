**Find the original number of the `n`-th token that is still not crossed out after `r` rounds.** The number can have thousands of digits, and every digit matters.

Tokens are numbered `1, 2, 3, ...` in an endless line. In round `i`, look only at the tokens **not yet crossed out**, in increasing order. Count them from 1 and cross out the `k[i]`-th, the `2·k[i]`-th, the `3·k[i]`-th one, and so on for the whole line.

Write the function `originalToken(n, k)` (in Python and C: `original_token`). It returns the number: a whole number in Python, and its decimal text elsewhere.
