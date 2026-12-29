Write four functions for a chart that keeps `r * c` numbers in **one block**: the rotis eaten by each of `c` players on each of `r` days.

All of day `0` is stored first, then all of day `1`, and so on.

- `int *make_chart(int r, int c)`: one block of `r * c` numbers, all `0`.
- `int *cell(int *chart, int r, int c, int day, int player)`: the address of that day and player inside the block.
- `int day_total(const int *chart, int r, int c, int day)`: rotis eaten by the whole team on that day.
- `int player_total(const int *chart, int r, int c, int player)`: rotis eaten by that player on all days.

The program around them is written for you. It fills the block from front to back without using `cell`, and it frees the block with one `free`.
