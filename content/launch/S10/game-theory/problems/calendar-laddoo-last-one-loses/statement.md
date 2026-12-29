Count the stretches of trays on which the first player wins.

- Day `i` has a tray with `a[i]` laddoos.
- A game is played on a **stretch of days in a row**, `l` to `r`, using only those trays.
- Gauri and Farhan take turns, Gauri first. A turn picks one tray of the stretch and eats **one or more** laddoos from it.
- Whoever eats the **very last laddoo of the stretch loses**. Both play as well as possible.

**Count the stretches `l ≤ r` in which Gauri wins.** Trays are full again for every new stretch.

Write the function `goodStretches(n, a)` (in Python and C: `good_stretches`).
