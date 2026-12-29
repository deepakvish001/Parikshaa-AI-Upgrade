**Write the class `SeatMap`**, the seats of one hall, so that when many people book the same seat at the same time exactly one of them gets it.

The interface `Desk` is given: `allows(person)` says whether this person may sit in the hall. It can be slow.

- `SeatMap(seats, desk)`: the names of the seats, all different. Every seat is free at first.
- `book(seat, person)`: when the seat is unknown or taken, returns `false` and does not ask the desk. Otherwise it asks `desk.allows(person)`. On `false` it returns `false` and the seat stays free. On `true` the seat is this person's, and it returns `true`.
- `cancel(seat, person)`: frees the seat and returns `true` only when this person has it; otherwise `false`.
- `owner(seat)`: the person's name, or `""` when the seat is free or unknown.
- `freeSeats()`: the free seats, in the order in which the constructor got them.

**All methods may be called from many threads at once.** Two people may never both hear `true` for one seat, unless it was cancelled in between. In a rush of many threads the desk may be asked more than once.

The program makes several halls. Seats with the same name in two halls have nothing to do with each other.
