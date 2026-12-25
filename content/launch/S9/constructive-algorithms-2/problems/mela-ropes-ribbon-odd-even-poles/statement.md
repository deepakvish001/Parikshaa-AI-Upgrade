A mela ground has `n` poles and `m` ropes. Rope `j` joins two different poles `u` and `v`. Two poles may be joined by more than one rope.

Meena ties **one ribbon on every rope**, next to one of its two poles. That pole gets the ribbon. The organiser gives each pole `i` a wish `need[i]`: `1` means the pole must get an **odd** number of ribbons, `0` means an **even** number (zero is even).

**Choose a pole for every ribbon so that every wish holds, or say that it cannot be done.** Any valid choice is accepted.

Write the function `tieRibbons(n, need, ropes)` (in Python and C: `tie_ribbons`) that returns the chosen pole of each rope, in the order of the ropes.
