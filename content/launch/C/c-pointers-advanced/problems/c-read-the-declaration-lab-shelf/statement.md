The chemistry lab of the school has `n` shelves with `5` boxes on each, and every box holds some test tubes: `int shelf[n][5]`. The lab keeper also has 20 paper tags, `int *tag[20]`. Read the two declarations with care: `tag` is an **array of 20 pointers**, each to one box, while `int (*one)[5]` is **one pointer to a whole shelf** of 5 boxes.

**Write these three functions.** All numbers start at `0`.
- `void tie_tag(int *tag[], int t, int (*shelf)[5], int s, int b)` ties tag `t` to box `b` of shelf `s`.
- `int shelf_of(int (*shelf)[5], int n, const int *box)` returns the number of the shelf that holds the box at address `box`.
- `int shelf_total(int (*one)[5])` returns the number of test tubes on the shelf that `one` points to.

A tag always follows its box: when tubes are added through it, the shelf changes. The program adds the tubes and prints. There are many questions.
