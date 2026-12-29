**Write two functions** for menu boards of `n` days. A board does not copy a dish name: each day is a `char *` that points to one of `m` name cards, so many days (on two boards) can point to the same card.

- `void swap_days(char *board[], int x, int y)` exchanges what days `x` and `y` of this board show. Positions start at `0`. No other day, and no other board, may change.
- `int days_with(char *board[], int n, const char *dish)` returns on how many of the `n` days the board shows exactly the name `dish`.

The program reads the cards, fills the boards `1` and `2`, calls your functions and prints.
