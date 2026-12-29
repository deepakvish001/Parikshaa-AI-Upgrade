Count the ways to seat exactly `m` students in a hall so that no two are side or diagonal neighbours.

A hall has `r` rows of `c` seats. `#` is a broken seat and `.` a good one.

- **No side neighbours:** not in seats `j` and `j + 1` of the same row.
- **No diagonal neighbours:** a student in row `i`, seat `j`, has nobody in row `i + 1`, seat `j - 1` or `j + 1`.
- Sitting **straight behind** (row `i + 1`, seat `j`) is allowed.

Students are alike: a placement is the set of `m` seats used.

**For each hall, print the number of placements.** With `m = 0` the answer is 1; if no placement exists it is 0.

Fill **row by row**; a row's pattern is a number whose bit `j` is 1 when seat `j` is used. Write recursive `countRows(i, prev, left)` (in Python and C: `count_rows`): the ways to seat `left` more students in rows `i, i + 1, ..., r - 1` when row `i - 1` uses pattern `prev`.

- If `left` is 0, that is one placement.
- **Capacity prune:** if the fullest possible rows from `i` to the end cannot hold `left` students, return 0 (take each row's most on its own and add).
- Otherwise try every good pattern of row `i` (no two neighbouring bits, no broken seat, at most `left` students, no diagonal neighbour of `prev`) and add `countRows(i + 1, pattern, left - students in pattern)`.

Write `countSeatings(hall, m)` (in Python and C: `count_seatings`) that lists the good patterns of each row, finds capacities, and calls `countRows(0, 0, m)`.
