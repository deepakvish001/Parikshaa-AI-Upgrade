A cinema hall has `rows` rows of `8` seats (`COLS` in the program). Every seat has a score, which is negative for a bad seat. The hall is one 2-D array `int hall[rows][COLS]`, so `hall` passed to a function is a **pointer to a row**, of type `int (*)[COLS]`.

**Write two functions.**

`int (*best_block(int (*hall)[COLS], int rows, int h, int left, int w))[COLS]`
A block is `h` rows next to each other, only its columns `left` to `left + w - 1` (counted from 0). Return **a pointer to the first row of the block with the largest total score**. If several blocks have the largest total, return the one nearest to row 0.

`long long picked_sum(int **picked, int h, int left, int w)`
For a school booking the rows are chosen by hand. `picked[0]` to `picked[h - 1]` are pointers to the first seats of chosen rows, in any order, and a row may be chosen twice. Return the total score of columns `left` to `left + w - 1` over these `h` entries.

The program around the functions is written for you. It reads the hall once, makes the calls, and finds the row number and the total of your block itself.
