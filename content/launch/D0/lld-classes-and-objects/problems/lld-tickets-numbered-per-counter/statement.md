**Write the classes `Ticket` and `BookingCounter`** for a bus stand where several windows sell tickets at the same time.

`BookingCounter`:

- `BookingCounter(code)`: a new window with the letters `code`. It has sold nothing.
- `issue(passenger)`: sells a ticket and returns the new `Ticket`.
- `cancel(ticket)`: returns `true` when **this very counter** issued that ticket and it was not cancelled before. Otherwise it returns `false` and nothing changes.
- `issued()`: how many tickets this counter has issued, cancelled ones too.
- `active()`: how many of them are not cancelled.

`Ticket`:

- `passenger()`: the name given to `issue`.
- `label()`: `code-serial`, like `a-3`. The serials of a counter are `1`, `2`, `3` and so on. **Every counter counts for itself**, also when two counters have the same `code`.
- `number()`: the place of the ticket among all tickets of all counters, from `1` in the order of issue.
- `Ticket.madeSoFar()`: called on the class, not on an object. How many tickets all counters have made together, cancelled ones too.

A cancelled ticket keeps its label and number, and no later ticket gets them again. Two counters with one `code` can both have an `a-1`; these are two different tickets.

The program never calls the constructor of `Ticket`, so its shape is up to you.

In Python the method is `Ticket.made_so_far()`.
