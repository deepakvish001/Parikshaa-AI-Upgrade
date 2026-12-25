A sari showroom has `n` hooks in a row, numbered `1` to `n`, with one sari on each. The sari now on hook `i` belongs on hook `home[i]`, and all homes are different. An assistant may swap the saris of any two hooks `i` and `j`. That swap costs `|i − j|`, the steps between the hooks.

**Bring every sari to its home with the smallest possible total cost.** Return the swaps in order. The number of swaps does not have to be small, only the total cost has to be the smallest. Any correct list of at most `200000` swaps is accepted.

Write the function `planSwaps(n, home)` (in Python and C: `plan_swaps`) that returns the list of swaps as pairs of hook numbers. In C it writes the hooks into `first` and `second` and returns how many swaps there are.
