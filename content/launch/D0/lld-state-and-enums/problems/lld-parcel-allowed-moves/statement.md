**Write the class `Parcel`**, whose status can only go along the allowed moves; any other move is refused and changes nothing.

The enum `Status` is given, in this order: `BOOKED`, `PICKED`, `HUB`, `OUT`, `DELIVERED`, `RETURNED`, `CANCELLED`.

These moves are allowed, and no others:

- from `BOOKED`: `PICKED`, `CANCELLED`
- from `PICKED`: `HUB`
- from `HUB`: `OUT`
- from `OUT`: `HUB` (nobody was at home), `DELIVERED`, `RETURNED`
- from `DELIVERED`, `RETURNED` and `CANCELLED`: none

The class:

- `Parcel()`: a new parcel is `BOOKED`.
- `status()` returns the present status.
- `moveTo(status)` makes the move and returns true. If it is not allowed, it returns false and nothing changes. A move to the present status is not allowed either.
- `moves()` returns how many moves were made so far. Refused ones do not count.
- `nextStatuses()` returns a list of the statuses allowed from here, in the enum's order. **It is a new list each time**: the program around your class empties the list it gets, and this must harm no parcel.
- `isClosed()` returns true when no move is allowed any more.

The program uses several parcels in turn.

In Python the methods are `move_to`, `next_statuses` and `is_closed`.
