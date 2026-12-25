An architect's floor is a grid of `n × m` square spots. On each spot she puts either a marble tile or a plain tile.

She has a brass inlay that is `a` spots tall and `b` spots wide. It cannot be turned. A **place for the inlay** is any block of `a` rows and `b` columns in which **every tile is marble**. Two places may overlap, and each of them is counted.

The client wants the floor to have **exactly `k`** places for the inlay. Marble is costly.

**Print a floor with exactly `k` places that uses as few marble tiles as possible, or say that `k` places are impossible.** Any floor with the fewest marble tiles is accepted.

Write the function `layMarble(n, m, a, b, k)` (in Python and C: `lay_marble`) that returns the `n` rows of the floor, `#` for marble and `.` for plain, or an empty list (in C: `NULL`) if it is impossible.
