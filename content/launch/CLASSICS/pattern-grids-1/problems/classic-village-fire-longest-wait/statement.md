Find how long Bhola can wait at home and still escape a spreading fire. The map is a grid: `#` is a brick wall, `.` is open ground, `F` is burning at minute `0`, `S` is Bhola's house and `E` is the only safe gate. The ground under `S` and `E` can burn like open ground.

Every minute, first Bhola may move one cell up, down, left or right (or stay), and then the fire spreads from every burning cell to all its neighbours in those four directions. Neither can pass a wall or leave the grid. Bhola may never step into a burning cell, and he is caught if the fire spreads into his cell.

One exception: **if Bhola steps into `E` in the same minute in which the fire reaches it, he is safe**.

**Find the largest number of whole minutes he can wait at `S` and still reach `E` safely.**

- If he cannot reach `E` even when he starts at once, print `-1`.
- If he can wait any number of minutes and still get out, print `1000000000`.

Write the function `longestWait(grid)` (in Python and C: `longest_wait`).
