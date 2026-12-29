**Rewrite the class `SeatFinder` so that it can seat a group of any size.** The starter holds the working code. It has five special cases: one person, two, three, four, and a group as large as a whole row. A group of 5 in a row of 8 is turned away.

- `SeatFinder(lengths)`: `lengths` is a list with the number of seats of each row. Rows are numbered from 1, and the seats of a row from 1. All seats are free.
- `seat(size)`: finds `size` free seats side by side in one row. It takes the place in the lowest row, and in that row the place that starts at the lowest seat. The seats are taken now. Returns a list of three numbers: the row, the first seat, the last seat. When there is no such place, it returns an empty list and nothing changes.
- `giveBack(row, seat)`: one person leaves. The seat is free again, and the method returns true. It returns false and changes nothing when the seat is free already, or when there is no such row or seat.
- `freeSeats()`: a list with the number of free seats of each row, in the order of the rows.

Lists belong to the caller. The program writes zeros into the `lengths` that it gave you and into every list that it got from `freeSeats`, and goes on asking. Your answers must not change.

In Python the methods are `seat`, `give_back` and `free_seats`. In Java the lists are `int[]`.
