A jewellery fair has a wall of lamps with `r` rows and `c` columns. Every row has a switch and every column has a switch. Pressing a switch flips all lamps of that row or column: off becomes on, on becomes off. All lamps are off at the start.

The organiser cares about only `k` of the lamps. For each of them a note says whether it must be **on** or **off** at the end. All other lamps may end in any state.

**Find the smallest number of switches to press so that every note is obeyed.** If no choice of switches obeys all notes, the answer is `-1`.

Write the function `fewestSwitches(r, c, row, col, want)` (in Python and C: `fewest_switches`). Note number `i` says that the lamp in row `row[i]` and column `col[i]` must end as `want[i]`, where 1 is on and 0 is off. One lamp may have several notes.
