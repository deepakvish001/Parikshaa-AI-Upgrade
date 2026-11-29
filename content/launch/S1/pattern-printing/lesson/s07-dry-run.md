**Example 5: the pyramid.** For each row i, the first inner loop prints n − i spaces, the second prints 2i − 1 stars, and then the row ends. For n = 3:

| i | spaces n − i | stars 2i − 1 | line printed |
|---|---|---|---|
| 1 | 2 | 1 | `  *` |
| 2 | 1 | 3 | ` ***` |
| 3 | 0 | 5 | `*****` |

In row 3 the space loop runs 0 times: `s <= 0` is false from the start. That is fine, and it is why the formula needs no special case.

Count one more thing: every row has n − i + 2i − 1 = n + i − 1 characters, so it is n + i − 1 wide. The rows are **not** all the same width. The pyramid looks centred only because the spaces push the short rows to the right.
