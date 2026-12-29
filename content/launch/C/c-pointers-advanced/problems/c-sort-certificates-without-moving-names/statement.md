**Write `void make_order(const char *order[], char reg[][12], int n)`.** `reg[i]` is the name in row `i + 1` of a register, and rows are in order of admission (number `n` is the newest). **The rows must not be moved or changed.**

Fill `order[0]` to `order[n - 1]` with pointers to the rows of `reg` (each row exactly once), in calling order:
- the name that comes first by `strcmp` is called first;
- for equal names, the newer admission (bigger register number) is called first.

The program finds the register number from each pointer and prints it.
