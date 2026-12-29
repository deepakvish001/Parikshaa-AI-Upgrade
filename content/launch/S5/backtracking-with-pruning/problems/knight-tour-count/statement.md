Count the knight's tours that visit every dry square exactly once.

On the board, `#` is a puddle and `.` is a dry square. A knight starts on a given dry square and jumps as in chess: two squares in one direction and one to the side. There are at most 8 such jumps. A jump may pass over puddles; it only has to land on a dry square inside the board.

A **tour** is a sequence of jumps from the start that lands on **every dry square exactly once**, ending anywhere. Two tours differ if at some step they land on different squares. If the board has only the start square, there is exactly 1 tour. If there is none, print `0`.

**For each board, print how many tours there are.**

Write a recursive function `countTours(r, c, left)` (in Python and C: `count_tours`):

- the knight is on row `r`, column `c`; its path so far is marked visited;
- `left` dry squares are unvisited;
- it returns the number of ways to visit all of them exactly once.

Mark a square when you jump on it, unmark on return. Stop early when some unvisited dry square has no unvisited dry square one jump away and is not the last one left.

Every test needs at most `3 · 10^5` calls with this check. A path has at most 36 squares, so recursion is at most 37 deep.
