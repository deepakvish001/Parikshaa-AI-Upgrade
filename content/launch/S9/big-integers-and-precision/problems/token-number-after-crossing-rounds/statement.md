A ticket counter has an endless line of tokens numbered `1, 2, 3, ...`. Before opening, the clerk makes `r` rounds of crossing out.

In round `i`, he looks only at the tokens **not yet crossed out**, in increasing order. He counts them from 1 and crosses out the `k[i]`-th, the `2·k[i]`-th, the `3·k[i]`-th one, and so on for the whole line.

**After all `r` rounds, find the original number of the `n`-th token that is still not crossed out.**

The number can have thousands of digits, and every digit matters.

Write the function `originalToken(n, k)` (in Python and C: `original_token`). It returns the number: a whole number in Python, and its decimal text elsewhere.
