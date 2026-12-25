A city is a grid of `r` rows and `c` columns. `#` is a building, `.` is a road square, `S` is the courier depot and `T` is the customer. The delivery van moves one square at a time: north, south, east or west.

The van starts at `S` facing any direction you like, so its first move is free to choose. At each later move it may **go straight**, **turn left** or **turn right**, and then move one square. It can never reverse (make a U-turn in one move). Left and straight are free, but every **right turn** means waiting at a signal. A turn is measured from the way the van is facing: a van going north turns right to go east.

**Find the fewest right turns on a trip from `S` to `T`.** The trip may be as long as you like and may pass a square more than once. If `T` cannot be reached, the answer is `-1`.

Write the function `fewestRightTurns(grid)` (in Python and C: `fewest_right_turns`) that returns this number.
