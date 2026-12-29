Push one heavy crate to the loading bay with as few pushes as possible. The floor is a grid: `#` is a wall, `.` is empty floor, `S` is where the worker stands, `B` is the crate and `T` is the loading bay. The floor under `S`, `B` and `T` is ordinary floor.

The worker walks one cell up, down, left or right. They cannot enter a wall, walk through the crate or leave the grid. If they stand next to the crate and step into its cell, the crate moves one cell further in the same direction. This is a **push**, allowed only if that next cell is inside the grid and is not a wall. The crate can never be pulled.

**Find the fewest pushes that bring the crate to `T`.** Only pushes are counted, not walking. The worker may finish anywhere. If the crate can never reach `T`, the answer is `-1`.

Write the function `fewestPushes(grid)` (in Python and C: `fewest_pushes`).
