A lab packs small crystals in cube trays. A tray of **side** `s` holds `s` layers of `s` rows of `s` crystals, so it has `s · s · s` crystals. The side is a whole number, at least `1`.

A team of `t` chemists gets one full tray and must share **all** its crystals equally. No crystal may be cut or left over. The lab always picks the smallest side `s` for which this works. For example, a team of `12` gets a tray of side `6`: its `216` crystals give `18` to each chemist, and no smaller side works.

There is one team of each size `1, 2, 3, ..., n`.

**Find the sum of the sides of all `n` trays, modulo `1000000007`.**

Write the function `sumOfSides(n)` (in Python and C: `sum_of_sides`) that returns this sum.
