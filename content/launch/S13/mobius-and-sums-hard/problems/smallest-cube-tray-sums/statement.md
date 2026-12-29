**For each `t` from `1` to `n`, take the smallest side `s` whose cube `s · s · s` is divisible by `t`, and return the sum of these sides modulo `1000000007`.**

A tray of **side** `s` holds `s · s · s` crystals. A team of `t` chemists gets one full tray and shares **all** its crystals equally, with no crystal cut or left over. The smallest side that works is used.

A team of `12` gets side `6`: `216` crystals, `18` each.

There is one team of each size `1, 2, 3, ..., n`.

Write `sumOfSides(n)` (in Python and C: `sum_of_sides`) that returns this sum.
