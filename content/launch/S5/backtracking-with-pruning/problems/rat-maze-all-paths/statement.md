For the school science fair, Riya's class builds a cardboard maze for Golu, the class hamster. The maze is an `n × n` grid. A cell marked `1` is open and a cell marked `0` is a wall. Golu starts in the top-left cell `(0, 0)`, and his food is in the bottom-right cell `(n - 1, n - 1)`.

In one move Golu goes to a neighbouring open cell: down (`D`), left (`L`), right (`R`) or up (`U`). He never steps on the same cell twice in one path. A **path** is written as the string of its moves, for example `DRDR`.

**Print every path from the start to the food, one per line, in dictionary order, and then the number of paths.** Dictionary order compares the strings letter by letter, with `D < L < R < U`. The path stops as soon as it reaches the food. If the start or the food is a wall, or there is no path, print only `0`.

Write a recursive function `findPaths(r, c, path, out)` (in Python and C: `find_paths`):

- Golu stands on `(r, c)`, `path` holds the moves so far, and every cell of the path is marked visited;
- it adds every way to go on from `(r, c)` to the food to `out`, in dictionary order.

Try the moves in the order `D`, `L`, `R`, `U` and the paths come out already sorted.

Every maze in the tests has at most `20000` paths, and the whole output is below `900 KB`. A path has at most `48` moves, so the recursion is at most `49` calls deep.
