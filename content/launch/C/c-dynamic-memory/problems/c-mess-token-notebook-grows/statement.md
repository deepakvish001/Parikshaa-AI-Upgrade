A mess writes meal token numbers in a notebook. Nobody knows how many will come. When the notebook is full, the manager gets a new one with **double the places** and keeps all old tokens. The very first notebook has `first` places.

The type is `typedef struct { int *data; int size; int cap; } Book;` and an empty one is `{NULL, 0, 0}`.

**Write** `void add_token(Book *b, int token, int first)`. When `size` equals `cap`, grow: the new `cap` is `first` if `cap` is `0`, else twice the old `cap`. Then store the token.

Grow with `resize(p, bytes)`, which works like `realloc` and may be called with `p = NULL`. It counts its calls and the blocks you hold. Call it **only when the notebook is full**. Freeing at night is done by the program.
