On sports day, the Class 7 students draw a board of chalk squares on the school ground for a game called **Ghoda Daud**. Some squares have puddles: a puddle is `#`, a dry square is `.`.

Arjun stands on a dry square. He jumps like the horse (the knight) in chess: two squares in one direction and then one square to the side, an "L". From a square there are at most 8 such jumps. A jump may pass over puddles; it only has to land on a dry square inside the board.

A **tour** is a sequence of jumps that starts on Arjun's square and lands on **every dry square exactly once**. It may end on any square. **For each board, print how many tours there are.** Two tours are different if at some step they land on different squares. If the board has only the start square, there is exactly 1 tour (no jump at all). If there is no tour, print `0`.

Write a recursive function `countTours(r, c, left)` (in Python and C: `count_tours`):

- the knight stands on row `r`, column `c`; every square on its path so far is marked visited;
- `left` dry squares are still unvisited;
- it returns the number of ways to visit all of them, each exactly once.

Mark a square when you jump onto it and unmark it when you come back. Plain search is too slow here: stop early when some unvisited dry square has no unvisited dry square one jump away and it is not the last square left (such a square could only be entered from the knight and never left again).

Every board in the tests is chosen so that a search with this check makes at most `3 · 10^5` calls. The path has at most 36 squares, so the recursion is at most 37 calls deep.
