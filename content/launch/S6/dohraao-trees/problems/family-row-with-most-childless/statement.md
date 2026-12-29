**Find the row that has the most people with no children, and how many such people it has.** If several rows have the same largest count, take the row farthest from row 0.

- A family chart has `n` people. Person `1` is the oldest and is in row `0`.
- Every other person has one parent in the chart and sits one row below that parent.
- A parent's number is always smaller than the child's.

Write `busiestRow(n, parent)` (in Python and C: `busiest_row`) that returns the row and the count.
