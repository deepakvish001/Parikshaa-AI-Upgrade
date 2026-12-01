Aman and Bilal share a hostel room and one long book shelf with `cap` slots in a row. To keep things fair, Aman puts his books starting from the **left** end, and Bilal starts from the **right** end. Each one keeps his books as a stack: a new book goes next to his last one, toward the middle, and he can take back only the book he put last. The free slots are always in the middle, between the two piles.

There are `q` commands, one per line:

- `put A x` or `put B x`: Aman (or Bilal) puts book `x` on his pile. If no slot is free anywhere on the shelf, nothing changes and the answer is `FULL`. Otherwise the answer is `OK`.
- `take A` or `take B`: Aman (or Bilal) takes back his newest book. The answer is its number, or `EMPTY` if he has no book on the shelf.

Note that one person may use far more than half of the shelf: the shelf is full only when **all** `cap` slots hold books.

**Run the commands in order and print the answer to each one on its own line.**

Build the shelf as **one** array `a` of size `cap` holding both stacks, with counts `sa` and `sb`. Write `putBook(side, x)` and `takeBook(side)` (in Python and C: `put_book`, `take_book`), where `side` is `0` for Aman and `1` for Bilal. `putBook` returns `false` when the shelf is full; `takeBook` returns `-1` when that side has no book. Both must be O(1).
