The school mess notes how many rotis each of `c` players of the sports team eats on each of `r` days. The chart is kept in **one block** of `r * c` numbers: all of day `0` first, then all of day `1`, and so on.

**Write these four functions.**

- `int *make_chart(int r, int c)`: one block of `r * c` numbers, all `0`.
- `int *cell(int *chart, int r, int c, int day, int player)`: the address of that day and player inside the block.
- `int day_total(const int *chart, int r, int c, int day)`: rotis eaten by the whole team on that day.
- `int player_total(const int *chart, int r, int c, int player)`: rotis eaten by that player on all days.

The program around them is written for you. It fills the block from front to back without using `cell`, and it frees the block with one `free`.
