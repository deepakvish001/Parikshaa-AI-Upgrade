For Diwali, the housing society in Pune has put `n` electric diyas in one long row along the main gate. Some diyas are lit and some are dark. The row is written as a string `s` of `0`s and `1`s: `s[i] = 1` means diya `i` is lit, and `s[i] = 0` means it is dark.

The electrician, Sunil bhau, has a strange remote. One **press** works on exactly `k` **neighbouring** diyas, a block `j, j + 1, ..., j + k - 1` that he chooses, and it **flips** every diya in the block: a lit diya goes dark and a dark diya lights up. The block must lie fully inside the row, so `0 ≤ j ≤ n - k`.

**Print the fewest presses that make every diya lit. If it cannot be done, print `-1`.**

If every diya is already lit, the answer is `0`.

For example, with `k = 3` and the row `00010110`, three presses are enough: on the block starting at diya 0, then at diya 4, then at diya 5. Fewer presses cannot do it.

Write the function `fewestFlips(s, k)`, which returns the answer. In Python and C the name is `fewest_flips`. A row can have `200000` diyas and a block `100000` of them, so actually flipping every diya of every press is far too slow.
