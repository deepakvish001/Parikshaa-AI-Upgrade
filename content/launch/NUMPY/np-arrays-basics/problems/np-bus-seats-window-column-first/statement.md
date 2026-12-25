A bus has rows of `w` seats each. The booking system gives one flat list of ticket numbers: first the `w` seats of row 1 from left to right, then row 2, and so on. The checker wants it the other way: **all seats of column 1 from front to back, then column 2**, and so on.

**Write `seat_columns(seats, w)`.** `seats` is a 1-D array of dtype `int64` whose length is a multiple of `w`. Return a tuple `(table, walk)`:

- `table`: a 2-D array with `w` rows; row `i` holds column `i` of the bus, from front to back;
- `walk`: a 1-D array with the rows of `table` one after another.

Do not change `seats`. The program around your function reads the cases and prints the results.
