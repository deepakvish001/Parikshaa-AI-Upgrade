Count the walks that take a goat out of a field of `rows` × `cols` square plots. There is no fence around the field. The goat starts on the plot in row `r` and column `c`. Rows and columns are numbered from 1.

In one move the goat goes 1 plot up, down, left or right. It can make **at most `moves` moves**. As soon as it steps outside the field, its walk is over.

**Count the different walks that take the goat out of the field.** Two walks are different if their lists of directions are different. The goat may visit a plot many times. The count can be very large, so return it modulo `1000000007`.

Write the function `countEscapes(rows, cols, moves, r, c)` (in Python and C: `count_escapes`).
