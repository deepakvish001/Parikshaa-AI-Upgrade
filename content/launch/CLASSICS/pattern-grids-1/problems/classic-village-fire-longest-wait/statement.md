A fire has broken out in the village. The map is a grid: `#` is a brick wall, `.` is open ground, `F` is a place that is burning at minute `0`, `S` is the house of Bhola the potter and `E` is the only safe gate. The ground under `S` and `E` can burn like open ground.

Every minute, first Bhola may move one cell up, down, left or right (or stay), and then the fire spreads from every burning cell to all its neighbours up, down, left and right. Neither Bhola nor the fire can pass a wall or leave the grid. Bhola may never step into a burning cell, and he is caught if the fire spreads into the cell where he stands.

The gate is the one exception: **if Bhola steps into `E` in the same minute in which the fire reaches it, he is safe**, because he is already through before the fire spreads.

Bhola wants to stay at `S` as long as possible to pack his pots. **Find the largest number of whole minutes he can wait at `S` and still reach `E` safely.**

- If he cannot reach `E` even when he starts at once, print `-1`.
- If he can wait any number of minutes and still get out, print `1000000000`.

Write the function `longestWait(grid)` (in Python and C: `longest_wait`).
