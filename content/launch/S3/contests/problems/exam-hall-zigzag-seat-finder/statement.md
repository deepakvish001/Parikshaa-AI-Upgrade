The college seats students for the exam by a fixed plan. The hall has rows numbered `1, 2, 3, ...` from the front, and it has as many rows as needed.

Every odd row has `a` seats and every even row has `b` seats. Seats in a row are numbered from the left, starting at `1`.

Students get tokens `1, 2, 3, ...` and fill the hall row by row. In an **odd** row they sit from **left to right**. In an **even** row they sit from **right to left**. A row is filled completely before the next one starts.

**For each question, find the row and the seat number of the student with token `k`.**

Write the function `findSeat(a, b, k)` (in Python and C: `find_seat`) that returns the row and the seat.
