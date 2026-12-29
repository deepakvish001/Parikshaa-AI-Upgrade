Print every path from the top-left to the bottom-right cell of a maze, then the number of paths.

The maze is an `n × n` grid; `1` is open and `0` is a wall. Start at `(0, 0)`, end at `(n - 1, n - 1)`. Each move goes to a neighbouring open cell: down (`D`), left (`L`), right (`R`) or up (`U`). No cell is used twice in a path. A **path** is the string of moves, such as `DRDR`, and it stops as soon as it reaches the end cell.

**Print every path, one per line, in dictionary order (`D < L < R < U`), and then the number of paths.** If the start or end is a wall, or there is no path, print only `0`.

Write recursive `findPaths(r, c, path, out)` (in Python and C: `find_paths`):

- you stand on `(r, c)`, `path` holds the moves so far, and its cells are marked visited;
- it adds to `out` every way to go on to the end, in dictionary order.

Trying `D`, `L`, `R`, `U` in order gives sorted output. Each maze has at most `20000` paths, the output is below `900 KB`, a path has at most `48` moves, and recursion is at most `49` deep.
