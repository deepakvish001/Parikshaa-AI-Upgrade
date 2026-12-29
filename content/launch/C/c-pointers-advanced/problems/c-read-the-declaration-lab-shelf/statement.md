**Write three functions** for `int shelf[n][5]`: `n` shelves of `5` boxes, each holding some test tubes. There are also 20 paper tags, `int *tag[20]`: an **array of 20 pointers**, each to one box. In contrast, `int (*one)[5]` is **one pointer to a whole shelf** of 5 boxes. All numbers start at `0`.

- `void tie_tag(int *tag[], int t, int (*shelf)[5], int s, int b)` ties tag `t` to box `b` of shelf `s`.
- `int shelf_of(int (*shelf)[5], int n, const int *box)` returns the number of the shelf that holds the box at address `box`.
- `int shelf_total(int (*one)[5])` returns the number of test tubes on the shelf that `one` points to.

A tag always follows its box: when tubes are added through it, the shelf changes. The program adds the tubes and prints. There are many questions.
