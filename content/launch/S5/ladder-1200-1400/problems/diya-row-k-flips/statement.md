A row of `n` diyas is written as a string `s`: `s[i] = 1` means diya `i` is lit, and `s[i] = 0` means it is dark.

One **press** of a remote chooses a block of exactly `k` **neighbouring** diyas, `j, j + 1, ..., j + k - 1`, and **flips** all of them: lit goes dark and dark lights up. The block must lie inside the row, so `0 ≤ j ≤ n - k`.

**Print the fewest presses that make every diya lit, or `-1` if it cannot be done** (`0` if all are already lit).

For example, with `k = 3` and the row `00010110`, three presses are enough: on the blocks starting at diya 0, then 4, then 5. Fewer cannot do it.

Write the function `fewestFlips(s, k)` (in Python and C: `fewest_flips`), which returns the answer. A row can have `200000` diyas and a block `100000` of them, so actually flipping every diya of every press is far too slow.
