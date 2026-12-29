There are `n` kinds of sweets, numbered from 1 to `n`, with `c[k]` plates of kind `k`. Place all plates in one row with **no two neighbouring plates of the same kind**, using this rule from left to right:

- for each spot, among kinds that still have plates **and are not the one just placed**, take the kind with the **most plates left**; on a tie, the **smaller number**.

Whenever a good row exists, this rule never gets stuck. If none exists, it gets stuck before all plates are placed.

**Print the row the rule makes, as kind numbers from left to right, or `-1` if no good row exists.**

Write the function `arrangeRow(c)` (in Python: `arrange`; in C: `arrange_row`), which returns the row, or says that there is none.
