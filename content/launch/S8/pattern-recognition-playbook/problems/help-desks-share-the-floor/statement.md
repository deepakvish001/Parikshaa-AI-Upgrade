A big phone mall floor is a grid with `r` rows and `c` columns. `.` is open floor, `#` is a wall and `D` is a help desk. The desks are numbered 1, 2, 3, ... in reading order: row by row, left to right.

A shopper walks one cell up, down, left or right, never through a wall. A shopper standing on any open cell goes to the desk that needs the **fewest steps**. If two or more desks need the same number of steps, the shopper takes the desk with the **smallest number**.

A desk **owns** its own cell and every open cell whose shoppers go to it. A cell that can reach no desk belongs to nobody.

**Find the desk that owns the most cells, and how many it owns.** Among equal desks, take the smallest number.

Write the function `busiestDesk(grid)` (in Python and C: `busiest_desk`) that returns the desk number and its cell count.
