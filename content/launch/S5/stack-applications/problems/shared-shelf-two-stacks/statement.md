One shelf has `cap` slots. Aman stacks books from the **left** end and Bilal from the **right**, each toward the middle. Process `q` commands:

- `put A x` or `put B x`: put book `x` on that person's pile. Answer `OK`, or `FULL` (no change) if no slot is free anywhere;
- `take A` or `take B`: take that person's newest book. Answer its number, or `EMPTY`.

One person may use far more than half: the shelf is full only when **all** `cap` slots hold books.

**Print the answer to each command.**

Use **one** array `a` of size `cap` for both stacks, with counts `sa` and `sb`. Write `putBook(side, x)` and `takeBook(side)` (in Python and C: `put_book`, `take_book`), where `side` is `0` for Aman and `1` for Bilal. `putBook` returns `false` when full; `takeBook` returns `-1` when that side has no book. Both must be O(1).
