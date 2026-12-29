**Extend the working `Library` so that it lends any kind of item**, and write the new item `Ebook`. The code in your editor already lends paper books, but the library itself counts copies, due days and fines.

Two interfaces are given. An `Item` has:

- `title()`
- `lend(day)`: starts a loan on that day and returns it as a `Loan`, or returns nothing (Python `None`, otherwise `null` or `nullptr`) when it cannot be lent now.

A `Loan` has:

- `due()`: the last day of the loan.
- `isOpen(day)`: whether the reader still has the item on that day.
- `giveBack(day)`: ends the loan and returns the fine in rupees.

The items:

- `PaperBook(title, copies)`: due 14 days after the day of lending. The loan is open until it is given back, however late. The fine is `2` for each day after the due day.
- `Ebook(title, seats, total)`, new: due after 7 days. The loan is open up to and including the due day, unless it is given back earlier; **then it ends by itself**. No fine. At most `seats` loans are open at the same time, and at most `total` loans are made in its whole life. Giving back early frees the seat, but not one of the `total`.

`Library(limit)`:

- `addItem(item)` returns `false` when an item with this title is there already.
- `lend(member, title, day)` returns the first word that fits: `unknown` (no such title), `has` (the member has an open loan of it), `limit` (the member has `limit` open loans), `late` (the member has an open loan whose due day is over), `none` (the item cannot be lent now), else `ok`.
- `giveBack(member, title, day)` returns the fine, or `-1` when the member has no open loan of this title.
- `loans(member, day)` returns the open loans as texts `title:due`, in the order they were lent.

A refused `lend` uses nothing up. Days never go down. The program has an item of its own, `BoardGame`.

In Python the methods are `is_open`, `give_back` and `add_item`.
