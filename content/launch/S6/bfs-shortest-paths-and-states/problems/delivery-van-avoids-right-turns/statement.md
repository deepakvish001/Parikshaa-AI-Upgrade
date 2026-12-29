**Find the fewest right turns on a trip from `S` to `T`** in a grid of `r` rows and `c` columns. If `T` cannot be reached, the answer is `-1`.

- `#` is a building, `.` a road square, `S` the depot and `T` the customer.
- The van moves one square at a time: north, south, east or west.
- It starts at `S` facing any direction you like, so the first move is free to choose.
- At each later move it may **go straight**, **turn left** or **turn right**, and then move one square. It can never reverse.
- Only a **right turn** is counted. It is measured from the way the van is facing: a van going north turns right to go east.
- The trip may be as long as you like and may pass a square more than once.

Write `fewestRightTurns(grid)` (in Python and C: `fewest_right_turns`) that returns this number.
