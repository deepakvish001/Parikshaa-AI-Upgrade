A library register holds members. Each member has a name and a list of borrowed titles. Members join, borrow, return, hand all their books to a friend, and leave.

**Write the register.** `struct Member { char *name; char **book; int n; int cap; }` and `struct Register { struct Member *m; int count; int cap; }`. Member ids are 0, 1, 2, ... in joining order.

- `void reg_join(struct Register *r, const char *name)` adds a member with no books.
- `void reg_borrow(struct Register *r, int id, const char *title)` adds a copy of `title` at the end of the list.
- `void reg_return(struct Register *r, int id, int i)` frees book `i`; the last book moves into place `i`.
- `void reg_transfer(struct Register *r, int from, int to)` gives all books of `from` to `to`. **The longer list comes first and the shorter one is added after it; if equally long, the books of `to` come first.** `from` is left with no books.
- `void reg_leave(struct Register *r, int id)` frees the member's name and books; `name` becomes `NULL`. The id is never used again.
- `void reg_free(struct Register *r)` frees everything.

`main` passes only members who have not left, valid `i`, and `from != to`. Keep a copy of every string. Use `xmalloc`, `xcalloc`, `xrealloc`, `xfree`. A list with no books may hold a block or not. `main` subtracts the list and table blocks and prints the number of string blocks you hold.
