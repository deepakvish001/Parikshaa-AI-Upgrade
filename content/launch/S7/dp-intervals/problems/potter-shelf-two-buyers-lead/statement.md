A potter keeps `n` pots in one row on a shelf. Pot `i` has a value `v[i]`. Lata and Gopal buy them in turns, and Lata goes first. In each turn the buyer takes **one pot from the left end or the right end** of the row. This goes on until the shelf is empty.

Both know all the values. Each of them wants their own total to be as far ahead of the other's total as possible, and both play in the best way.

**Find Lata's total minus Gopal's total at the end.** The number can be zero or negative.

Write the function `potLead(v)` (in Python and C: `pot_lead`) that returns it.
