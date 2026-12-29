**For each question, find the row and the seat number of the student with token `k`.**

- Rows are numbered `1, 2, 3, ...` from the front, and there are as many rows as needed.
- Every odd row has `a` seats and every even row has `b` seats. Seats are numbered from the left, starting at `1`.
- Students with tokens `1, 2, 3, ...` fill the hall row by row. A row is filled completely before the next one starts.
- In an **odd** row they sit from **left to right**. In an **even** row they sit from **right to left**.

Write the function `findSeat(a, b, k)` (in Python and C: `find_seat`) that returns the row and the seat.
