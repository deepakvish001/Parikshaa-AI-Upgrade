Write functions for a rack of shelves, where each shelf holds a row of book numbers and may have a different length.

```c
typedef struct { int *books; int len; int cap; } Shelf;
typedef struct { Shelf *shelves; int n; int cap; } Rack;
```

The rack starts as `{NULL, 0, 0}`. Positions `i` and `k` count from 0 and are always valid.

- `void newShelf(Rack *r)` adds an empty shelf at the end.
- `void putBook(Rack *r, int i, int book)` puts `book` at the right end of shelf `i`.
- `int takeBook(Rack *r, int i)` removes the rightmost book of shelf `i` and returns it, or returns `-1` if the shelf is empty.
- `void removeShelf(Rack *r, int i)` removes shelf `i` with its books. The shelves after it move up and keep their order.
- `void swapShelves(Rack *r, int i, int k)` makes shelves `i` and `k` change places.
- `void freeRack(Rack *r)` frees everything.

The program around them is written for you: it reads the commands, checks the shelf numbers and prints.
