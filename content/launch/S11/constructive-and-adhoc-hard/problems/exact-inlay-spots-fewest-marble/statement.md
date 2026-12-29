Build an `n × m` floor with exactly `k` places for an inlay using as few marble tiles as possible, or say that `k` places are impossible.

- Each spot gets a marble or a plain tile.
- The inlay is `a` spots tall and `b` spots wide, and cannot be turned.
- A **place for the inlay** is any block of `a` rows and `b` columns in which **every tile is marble**.
- Places may overlap, and each is counted.

Any floor with the fewest marble tiles is accepted.

Write the function `layMarble(n, m, a, b, k)` (in Python and C: `lay_marble`). **Return the `n` rows, `#` for marble and `.` for plain, or an empty list (in C: `NULL`) if it is impossible.**
