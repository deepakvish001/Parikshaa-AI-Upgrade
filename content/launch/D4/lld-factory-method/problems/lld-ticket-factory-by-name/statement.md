**Write three kinds of bus ticket and the class `TicketFactory`**, which makes a ticket from the name of its kind.

The interface `Ticket` is given. It has two methods: `ride(km)` writes down one ride of `km` kilometres, and `fare()` returns the rupees to pay for all the rides so far.

- `OrdinaryTicket()`: every kilometre costs `2`.
- `ExpressTicket()`: every kilometre costs `3`, and every ride costs `20` more.
- `DayTicket()`: the fare is always `100`, also with no ride at all.
- `TicketFactory()` has one method, `create(kind)`:
  - `ordinary`, `express` and `day` return a ticket of that class.
  - **Each call returns a new ticket** with no rides on it. Two people with the same kind of ticket never share their rides.
  - Any other word is refused with an exception: `ValueError` in Python, `IllegalArgumentException` in Java, `invalid_argument` in C++, `Error` in JavaScript. Never return a ticket of another kind, and never return nothing.

An `ordinary` or `express` ticket with no rides has the fare `0`.

The program around your classes only knows `Ticket` and `TicketFactory`. It catches the exception and prints `refused`.
