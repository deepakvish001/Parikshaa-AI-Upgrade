**Write the class `GroupDesk`**, which books several seats for one person: all of them or none, also when many groups book at the same time.

Every `Seat` is given to you and has its own lock: `lock()`, `try_lock()`, `unlock()`, like a `mutex`. `holder()` returns the person's name, `""` for a free seat, and `give(person)` writes it. **`holder()` and `give()` may be called only by the thread that has this seat's lock.** `name()` is always allowed. The `Cashier` is given too: `take(person, seats)` takes the money for that many seats and says if it worked.

- `GroupDesk(seats, cashier)`: pointers to the seats of the hall, with different names.
- `book(person, wanted)`: `wanted` is a list of 1 or more seat names in any order; a name that comes twice counts once. It returns:
  - `"unknown"` when a name is not in the hall,
  - `"taken"` when one of the seats has a holder,
  - `"unpaid"` when the cashier returns `false`,
  - `"ok"` when all the seats are now this person's.

The cases are checked in this order. The cashier is asked only when all seats are free, once, with the number of different seats. Until it answers, nobody else may get these seats. Unless the answer is `"ok"`, no seat changes.

- `take` may throw. Then `book` lets the exception through, and no seat changes.
- When `book` is over, in whatever way, this thread has no lock any more.
- Groups may wait for each other, but never for ever. **Groups with no seat in common must be able to be at the cashier at the same time.**
