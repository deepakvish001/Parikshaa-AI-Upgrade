Find the fewest and most bags that can contain metal and still match all readings.

- There are `n` bags in a row, numbered `1` to `n`.
- At bag `i` the detector **beeps if at least one metal bag is at distance at most `r`**, among bags `i−r` to `i+r`. String `beep` has `1` for a beep, `0` for silence.
- In string `opened`, `1` means bag `i` was opened and had **no metal**; `0` means nobody opened it.

**Find the fewest and the most bags that can have metal, agreeing with every reading and opened bag.** If none agrees, answer `-1`.

Write the function `metalRange(n, r, beep, opened)` (in Python and C: `metal_range`).
