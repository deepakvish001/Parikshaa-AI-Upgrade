**Change the office program of one school so that many schools can run in it at once.**

The code you get works for one school. Its `Admissions`, `FeeDesk` and `Report` fetch the only `Book` with `Book.getInstance()`. Now each school needs a book of its own, shared by all the desks of that school. The constructors already take a book, but nobody uses it yet.

- `Admissions(book, fee)`: `admit(name)` returns the roll number and puts `fee` on the student's dues. Rolls are `1`, `2`, `3`, … in each school and are never used again. Returns `0`, and changes nothing, if the name is in the school now.
- `FeeDesk(book)`: `pay(name, amount)` lowers the dues and returns the receipt number; these also run `1`, `2`, `3`, … **through the whole school**, whichever desk writes them. Returns `0`, and changes nothing, if the student is not there or owes less than `amount`. `taken()` is the money taken by this desk object.
- `Report(book)`: `owing()` returns the names that still owe, in order of admission; `totalDue()` their sum.
- `School(fee)` ties it together: `book()`, `admissions()`, `report()`, and `feeDesk(number)`, which returns the same desk object for the same number.
- New: `transfer(name, other)` on a `School` moves a student to the school `other`. The student leaves here and is admitted there like any new one, with the fee of that school. Returns the new roll. Returns `0`, and **both schools stay as they were**, if the student is not here, still owes here, or `other` has that name (so also when `other` is this school).

The program also makes desks of its own: `new FeeDesk(school.book())`. You may change `Book` as you like.

In Python: `total_due`, `fee_desk`.
