A librarian keeps a shelf list of book titles and one backup of it. Changing the shelf must never change the backup.

**Write the functions of `struct Shelf { char **t; int n; int cap; }`.** Each title is its own block that the shelf owns. The buffer passed in is reused by `main`, so keep a copy.

- `void shelf_add(struct Shelf *s, const char *title)` adds at the end.
- `void shelf_rename(struct Shelf *s, int i, const char *title)` replaces title `i`.
- `void shelf_remove(struct Shelf *s, int i)` removes title `i`; the last title moves into place `i`.
- `void shelf_copy(struct Shelf *to, const struct Shelf *from)` makes `to` a separate copy of `from`. What `to` held before is freed.
- `void shelf_free(struct Shelf *s)` frees everything and leaves an empty shelf.

`main` only passes valid `i` (from 0). Use `xmalloc`, `xcalloc`, `xrealloc`, `xfree`: they count the blocks held. The pointer list `t` is one block (or `NULL`); `main` subtracts it and prints how many title blocks you hold.
