The board exams have come to St. Joseph's School in Lucknow. Each exam hall has `r` rows of `c` seats, and some seats are broken (`#`). Exactly `m` students must sit in each hall, one per good seat (`.`). The invigilator, Mrs. Fernandes, has a rule against copying:

- **No side neighbours:** two students may not sit next to each other in the same row (seats `j` and `j + 1`).
- **No diagonal neighbours:** a student in row `i`, seat `j`, may not have another student in row `i + 1`, seat `j - 1` or seat `j + 1`.
- Sitting **straight behind** someone (row `i + 1`, the same seat `j`) is allowed: the head in front blocks the view.

The students are not told apart: a placement is just the set of `m` seats that are used.

**For each hall, count the placements of exactly `m` students that follow the rule.**

Fill the hall **row by row**. A row's students form a pattern: a number whose bit `j` is 1 when seat `j` is used. Write the recursive function `countRows(i, prev, left)` (in Python and C: `count_rows`). It counts the ways to seat `left` more students in rows `i, i + 1, ..., r - 1` when row `i - 1` uses the pattern `prev`:

- If `left` is 0, everyone has a seat and the remaining rows stay empty: that is one placement.
- **Capacity prune:** if even the fullest possible rows from `i` to the end cannot hold `left` students, return 0. (For each row, take the most students it can hold on its own; add these numbers from row `i` to the end.)
- Otherwise try every good pattern of row `i`: no two neighbouring bits, no broken seat, not more than `left` students, and no diagonal neighbour of `prev`. Add up what `countRows(i + 1, pattern, left - students in pattern)` returns.

Write `countSeatings(hall, m)` (in Python and C: `count_seatings`) that lists the good patterns of every row, works out the capacities, and calls `countRows(0, 0, m)`.

If no placement exists, the answer is 0. With `m = 0` the answer is 1: the empty hall.
