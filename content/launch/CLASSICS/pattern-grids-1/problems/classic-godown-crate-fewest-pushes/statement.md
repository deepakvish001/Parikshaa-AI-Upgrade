Harpal works in a grain godown. The floor is a grid: `#` is a stack of sacks (a wall), `.` is empty floor, `S` is where Harpal stands, `B` is one heavy crate and `T` is the loading bay. The floor under `S`, `B` and `T` is ordinary floor.

Harpal walks one cell up, down, left or right. He cannot enter a wall, cannot walk through the crate and cannot leave the grid. If he stands next to the crate and steps into its cell, the crate moves one cell further in the same direction. This is a **push**, and it is allowed only if that next cell is inside the grid and is not a wall. He can never pull the crate.

**Find the fewest pushes that bring the crate to `T`.** Walking is free: only pushes are counted. Harpal may finish anywhere. If the crate can never reach `T`, the answer is `-1`.

Write the function `fewestPushes(grid)` (in Python and C: `fewest_pushes`).
