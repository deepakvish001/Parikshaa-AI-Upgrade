A delivery robot learns to drive in a colony. Its learning program does not read maps, it wants two tables: `P`, where a move may lead, and `R`, what a move pays on average. You build both from the map.

Each letter of the map is one cell: `.` is road, `#` a wall, `H` the robot's home and `D` an open drain. The **states** are all cells that are not walls, numbered from 0 row by row, each row from left to right. The **moves** are 0 up, 1 right, 2 down, 3 left.

The road is wet. A move goes

- in its own direction with chance `1 - slip`,
- to each of the two sides of that direction with chance `slip / 2`. For up and down the sides are left and right; for left and right they are up and down.

If the cell in the direction the robot really goes is a wall or lies outside the map, the robot stays where it is.

Every move pays `step` points. If it ends on `H` it pays `home` points more, if it ends on `D` it pays `drain` points more (a negative number is a loss). $R_{s,a}$ is the average pay of move $a$ in state $s$ over all it may lead to.

At home and in the drain the day is over: from such a cell every move stays there with chance 1 and pays 0.

**Write `build_world(rows, slip, step, home, drain)`.** `rows` is a list of strings of equal length. With `N` states, return `P` with shape `(N, 4, N)`, where $P_{s,a,e}$ is the chance that move $a$ in state $s$ ends in state $e$, and `R` with shape `(N, 4)`.

The program around your function reads the maps, asks for some states and moves, and prints the entries of your tables.
