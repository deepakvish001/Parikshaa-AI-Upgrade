3 more programs in C++ and Java, with the same output.

**Worked example 1: a robot on a grid.** The grid has 4 rows and 5 columns, and `#` is a wall. The robot starts at row 1, column 1 and reads 19 moves. A move into a wall or off the grid is a bump: the robot stays. All boundary logic lives in `canStand`. After a loop of 8 moves back to the start, it goes right, bumps into the edge 2 times and into a wall 3 times, then walks 2 cells left. It ends at row 1, column 3, with 5 bumps and 10 cells visited.

**Worked example 2: a line that re-joins.** 4 students wait at a counter that signs at most 2 forms per turn. A student with forms left goes to the back. The state is a queue of pairs (student, forms left). Student 2 needs 1 form and leaves at turn 2. Student 3 has 5 forms, comes to the counter 3 times and finishes last, at turn 7. An empty queue ends the loop, so n = 0 is safe.

**Worked example 3: a clock that wraps.** Each query adds up to 10^9 minutes to a time HH:MM. A minute-by-minute loop is too slow. Instead, turn the time into minutes since midnight, add, then divide by 1440 for the days and take the remainder for the time. The total is about 10^9, close to the `int` limit, so it is 64-bit to be safe. Corners: 23:45 plus 15 lands exactly on 00:00 of the next day, adding 0 changes nothing, and 00:00 plus 1439 is 23:59. Zero padding prints 9 hours 5 minutes as 09:05.
