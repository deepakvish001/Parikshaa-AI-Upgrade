**Choose a pole for every ribbon so that every pole gets the parity it wants, or say that it cannot be done.** Any valid choice is accepted.

- There are `n` poles and `m` ropes. Rope `j` joins two different poles `u` and `v`. Two poles may be joined by more than one rope.
- **One ribbon** is tied on every rope, next to one of its two poles. That pole gets the ribbon.
- `need[i]` is `1` if pole `i` must get an **odd** number of ribbons, and `0` for an **even** number (zero is even).

Write the function `tieRibbons(n, need, ropes)` (in Python and C: `tie_ribbons`) that returns the chosen pole of each rope, in the order of the ropes.
