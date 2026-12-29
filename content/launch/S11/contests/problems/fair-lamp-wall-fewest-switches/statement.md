A wall has lamps in `r` rows and `c` columns, all off at the start. Every row and every column has a switch that flips all its lamps: off becomes on, on becomes off.

Only `k` notes matter: each says whether one lamp must be **on** or **off** at the end. All other lamps may end in any state.

**Find the smallest number of switches to press so that every note is obeyed.** If no choice of switches obeys all notes, the answer is `-1`.

Write the function `fewestSwitches(r, c, row, col, want)` (in Python and C: `fewest_switches`). Note number `i` says the lamp in row `row[i]` and column `col[i]` must end as `want[i]`, where 1 is on and 0 is off. One lamp may have several notes.
