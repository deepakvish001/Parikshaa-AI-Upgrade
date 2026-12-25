A cricket team has two piles of name cards: the bench and the pitch side. Each pile is a stack: you add and take at its top.

**Write the functions of `struct Pile { char **c; int n; int cap; }`.**

- `void push_name(struct Pile *p, const char *name)` puts a copy of `name` on top.
- `int move_top(struct Pile *from, struct Pile *to)` moves the top card to `to`. **The name must not be copied:** the same block changes owner. Returns 0 if `from` is empty, else 1.
- `int drop_top(struct Pile *p)` removes and frees the top card; 0 if the pile is empty, else 1.
- `void swap_piles(struct Pile *a, struct Pile *b)` exchanges the two whole piles.
- `void pile_free(struct Pile *p)` frees everything.

Use `xmalloc`, `xcalloc`, `xrealloc`, `xfree`. Each pile's pointer list is one block (or `NULL`). `main` checks after a move that the top card of `to` is the very same block, and prints how many name blocks you hold.
