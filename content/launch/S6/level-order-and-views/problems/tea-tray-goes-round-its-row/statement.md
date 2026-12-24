In an office, the seating follows the reporting tree. The head sits alone in the first row. Every employee has at most two juniors, a left one and a right one, and they sit in the next row, keeping the left side left.

A tea tray moves only inside one row. **One pass** takes it to the next person to the right in the same row. From the rightmost person it goes back to the leftmost person of that row.

You get `q` questions. In each one, employee `x` has the tray and it is passed `k` times. **Tell who has it after those passes.** Each question starts fresh.

Write the function `teaHolders(root, queries)` (in Python and C: `tea_holders`) that returns one employee number for every question, in order. All employee numbers are different.
