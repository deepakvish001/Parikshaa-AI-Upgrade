**For each of `q` questions, tell who has the tray after employee `x` holds it and it is passed `k` times.** Each question starts fresh.

- Seating follows the reporting tree. The head sits alone in the first row. Every employee has at most two juniors, a left one and a right one, in the next row, keeping the left side left.
- **One pass** takes the tray to the next person to the right in the same row. From the rightmost person it goes back to the leftmost of that row.

Write `teaHolders(root, queries)` (in Python and C: `tea_holders`) that returns one employee number for every question, in order. All employee numbers are different.
