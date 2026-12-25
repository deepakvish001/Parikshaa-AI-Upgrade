At gate 4 the passengers board one by one. Each row of the aircraft has six seats, `A B C`, then the aisle, then `D E F`. So on the left side `C` is next to the aisle and `A` is at the window. On the right side `D` is next to the aisle and `F` is at the window.

A passenger reaches their row and goes to their seat before the next one boards. Every already seated passenger who sits **in the same row, on the same side, between the aisle and the new seat** must stand up once to let them in, and then sits down again. The same person may have to stand up many times.

**Find the total number of stand-ups.**

Write the function `standUps(rows, seats)` (in Python and C: `stand_ups`), where passenger `i` has row `rows[i]` and seat letter `seats[i]`, in boarding order.
