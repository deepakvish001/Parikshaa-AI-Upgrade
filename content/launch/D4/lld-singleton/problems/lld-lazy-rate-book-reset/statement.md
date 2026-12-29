**Write the class `RateBook`, whose one object is made at the first use and not before**, and which tests can forget and make afresh.

Reading the disk is slow. The class `Disk` is given: `Disk.readAll()` returns **its own map** of item to rate, and counts that it was read.

- `RateBook.getInstance()` (static) returns the one object. If there is none now, it makes one, and only then calls `Disk.readAll()`, once. A new book holds the rates that are on the disk at that moment, perhaps none at all.
- `RateBook.isMade()` (static) tells whether there is an object now. It never makes one.
- `RateBook.resetForTests()` (static) forgets the object. It reads nothing and makes nothing; the next `getInstance()` makes a new one. Without an object it does nothing.
- `rate(item)` returns the rate, or `0` for an item that is not in the book.
- `change(item, rate)` sets the rate of an item in this book, also of a new item.

After it is made, a book and the disk are separate: `change` leaves the disk as it is, and a later change on the disk does not show in the book. Somebody may still hold a book from before a reset. **That old book goes on working, with its own rates.**

In Python the methods are `get_instance`, `is_made`, `reset_for_tests` and `Disk.read_all`. In C++ `getInstance()` returns a `shared_ptr`.
