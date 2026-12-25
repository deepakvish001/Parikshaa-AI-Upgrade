The hostel mess keeps `m` name cards, one for each dish. Two notice boards, board `1` and board `2`, show the menu of `n` days. A board does not copy a name: each day is a `char *` that points to a card, so many days (on both boards) can point to the same card.

**Write these two functions.**
- `void swap_days(char *board[], int x, int y)` exchanges what days `x` and `y` of this board show. Positions start at `0`. No other day, and no other board, may change.
- `int days_with(char *board[], int n, const char *dish)` returns on how many of the `n` days the board shows exactly the name `dish`.

The program reads the cards, fills the boards, calls your functions and prints.
