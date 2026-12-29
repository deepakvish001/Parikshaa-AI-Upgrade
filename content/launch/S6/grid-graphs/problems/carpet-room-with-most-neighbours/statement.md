**Find the room with the most different neighbouring rooms.** Report its first tile and the number of neighbours.

- A floor plan is a grid of `n` rows and `m` columns. Each tile has a carpet colour, a small letter.
- A **room** is a largest group of tiles of the **same colour** in which you can get from any tile to any other by steps up, down, left or right, staying on that colour.
- Two rooms are **neighbours** if a tile of one shares a side with a tile of the other. Touching at a corner does not count.
- A neighbour counts once, however long the shared border is.
- On a tie, take the room whose first tile comes first, reading row by row, left to right.

Write `busiestRoom(plan)` (in Python and C: `busiest_room`) that returns the row, the column and the count. Rows and columns are numbered from 1.
