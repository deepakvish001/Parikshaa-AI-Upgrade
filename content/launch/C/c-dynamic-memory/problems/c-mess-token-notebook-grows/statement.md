**Write** `void add_token(Book *b, int token, int first)`. It adds a token number to a list that doubles its space when full.

The type is `typedef struct { int *data; int size; int cap; } Book;` and an empty one is `{NULL, 0, 0}`.

When `size` equals `cap`, grow: the new `cap` is `first` if `cap` is `0`, else twice the old `cap`. All old tokens are kept. Then store the token.

Grow with `resize(p, bytes)`, which works like `realloc` and may be called with `p = NULL`. It counts its calls and the blocks you hold. Call it **only when the list is full**. Freeing is done by the program.
