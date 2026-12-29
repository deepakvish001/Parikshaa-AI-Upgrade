From a text map, build the transition table `P` and the expected reward table `R` of a slippery grid world.

**Write `build_world(rows, slip, step, home, drain)`.** `rows` is a list of equal-length strings: `.` road, `#` wall, `H` home, `D` open drain. **States** are all non-wall cells, numbered from 0 row by row, left to right. **Moves**: 0 up, 1 right, 2 down, 3 left.

A move goes:

- its own direction with chance `1 - slip`;
- each of the two sides with chance `slip / 2` (for up and down: left and right; for left and right: up and down).

If the cell in the actual direction is a wall or off the map, the robot stays.

Every move pays `step`. Ending on `H` adds `home`; ending on `D` adds `drain` (negative is a loss). $R_{s,a}$ is the average pay of move $a$ in state $s$ over all outcomes. From home or drain every move stays there with chance 1 and pays 0.

**With `N` states return `P`, shape `(N, 4, N)`** ($P_{s,a,e}$ = chance that move $a$ in state $s$ ends in $e$), **and `R`, shape `(N, 4)`.**
