A long shelf in a court record room has `n` places, numbered from 1. Every place holds one file, and every file carries a **case number**. Files of one case are often far apart.

For a stretch of the shelf from place `l` to place `r`, the **spread** of a case is the last place minus the first place among the places **inside the stretch** that hold its files. A case with one file there has spread 0, and so has a case with no file there.

Then `q` entries are made, one after another:

- `1 p c`: the file at place `p` gets the case number `c` (it was filed wrongly before). The file does not move.
- `2 l r`: **add up the spreads of all cases** for the stretch from `l` to `r`, using the case numbers as they are now.

**Answer every entry of kind 2.** Write the function `spreadTotals(cases, entries)` (in Python and C: `spread_totals`) that returns the answers in order.
