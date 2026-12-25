On the school's annual day, certificates lie in a register in the order of admission: register number `1` is the oldest, number `n` the newest. The principal calls students in alphabetical order. The register is a legal record, so **its rows must not be moved or changed**.

**Write `void make_order(const char *order[], char reg[][12], int n)`.** `reg[i]` is the name of register number `i + 1`. Fill `order[0]` to `order[n - 1]` with pointers to the rows of `reg` (each row exactly once), in calling order:
- the name that comes first by `strcmp` is called first;
- for equal names, the newer admission (bigger register number) is called first.

The program finds the register number from each pointer and prints it.
