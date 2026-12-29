Count how many times seated passengers must stand up to let others in.

- Each row has seats `A B C`, the aisle, then `D E F`. `C` and `D` are next to the aisle; `A` and `F` are at the window.
- Passengers board one by one; each sits before the next boards.
- Every seated passenger **in the same row, on the same side, between the aisle and the new seat** stands up once and sits again. The same person may stand many times.

**Find the total number of stand-ups.**

Write the function `standUps(rows, seats)` (in Python and C: `stand_ups`), where passenger `i` has row `rows[i]` and seat letter `seats[i]`, in boarding order.
