`n` school teams play each other. The points of a fixture between teams `a` and `b` are the same as between `b` and `a`, so they are stored **once**. A fixture of a team with itself holds its practice points.

The table is a triangle: row `i` has exactly `i + 1` numbers, for partners `0` to `i`, and every row is its own block.

**Write these four functions.**

- `int **make_table(int n)`: `n` row pointers, row `i` with `i + 1` zeros.
- `int *slot(int **table, int a, int b)`: the address of the number for teams `a` and `b`, in either order.
- `int team_total(int **table, int n, int a)`: the sum of all fixtures of team `a`, each one once, its practice points included.
- `void free_table(int **table, int n)`: free all of it.

The program around them is written for you. To wipe row `i` it calls `free` on that row and puts a new zero row of the same length there.
