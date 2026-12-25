A librarian has two registers with `m` pages each. Every page holds one number. One register is on the **desk**, the other in the **cupboard**. `main` keeps a pointer to each: `int *desk` and `int *cupboard`.

**Write three functions.**

- `void swap_books(int **desk, int **cupboard, int m)`: afterwards the desk register is the one that was in the cupboard, and the other way round.
- `int *page_of(int *book, int m, int i)` returns a pointer to page `i` (pages are numbered 1 to `m`), or `NULL` if there is no such page.
- `int add_to(int *cell, const int *amount)` returns `0` if `cell` is `NULL`. Otherwise it adds `*amount` to `*cell` and returns `1`.

Swaps can come very often, and the registers are thick.
