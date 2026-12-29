Write four functions for a table of fixture points between `n` teams, stored as a triangle.

Points for teams `a` and `b` equal those for `b` and `a`, so they are stored **once**. A team's fixture with itself holds its practice points. Row `i` has exactly `i + 1` numbers, for partners `0` to `i`, and every row is its own block.

- `int **make_table(int n)`: `n` row pointers, row `i` with `i + 1` zeros.
- `int *slot(int **table, int a, int b)`: the address of the number for teams `a` and `b`, in either order.
- `int team_total(int **table, int n, int a)`: the sum of all fixtures of team `a`, each once, practice points included.
- `void free_table(int **table, int n)`: free all of it.

The given program wipes row `i` by calling `free` on it and putting a new zero row of the same length there.
