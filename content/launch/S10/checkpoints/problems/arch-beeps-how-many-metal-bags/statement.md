`n` bags wait in a row, numbered `1` to `n`. Some of them have metal inside. A detector arch is moved along the row and stops at every bag. At bag `i` it **beeps if at least one metal bag is at a distance of at most `r`** from bag `i`, that is, among bags `i−r` to `i+r`. The readings are a string `beep`: character `i` is `1` for a beep and `0` for silence.

Officers have also opened some bags by hand. In the string `opened`, character `i` is `1` if bag `i` was opened and had **no metal**. Character `0` means that nobody opened it.

**Find the fewest and the most bags that can have metal, so that every reading and every opened bag agree.** If no choice of metal bags agrees with them, the answer is `-1`.

Write the function `metalRange(n, r, beep, opened)` (in Python and C: `metal_range`).
