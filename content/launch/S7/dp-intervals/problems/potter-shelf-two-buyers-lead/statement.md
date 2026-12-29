Two players take items from the ends of a row in turns; find the first player's lead.

`n` pots stand in one row, and pot `i` has a value `v[i]`. Lata and Gopal buy in turns, and Lata goes first. In each turn the buyer takes **one pot from the left end or the right end**, until the shelf is empty.

Both know all the values. Each wants their own total to be as far ahead of the other's as possible, and both play in the best way.

**Return Lata's total minus Gopal's total at the end.** The number can be zero or negative.

Write the function `potLead(v)` (in Python and C: `pot_lead`) that returns it.
