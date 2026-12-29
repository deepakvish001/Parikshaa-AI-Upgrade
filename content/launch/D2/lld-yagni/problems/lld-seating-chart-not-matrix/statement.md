**Rewrite the class `SeatingChart` without the general `Matrix`**, so that a person has only one seat and a hall may be very large.

The chart in the starter stands on a `Matrix` that can also transpose, fill and swap rows. It has a cell for every seat. That fails now for two reasons. A person who takes a second seat must leave the first one. And the new halls have up to `1000000` rows with up to `1000000` places each, while at most `2000` people come.

The program needs just these calls:

- `SeatingChart(rows, places)`: an empty hall. Rows and the places in a row are numbered from `1`.
- `seat(name, row, place)` checks in this order:
  - `outside` when the hall has no such row or place.
  - `taken` when another person sits there.
  - otherwise `name` sits there now, any older seat of `name` is free, and the answer is `ok`. This also holds when `name` already sits exactly there.
- After `outside` and `taken` nothing has changed: `name` keeps the old seat.
- `placeOf(name)` returns the text `row-place`, like `2-3`, or `none` when `name` has no seat.
- `leave(name)` makes the seat free and returns true. It returns false when `name` has no seat.
- `row(row)` returns a new list of the names in this row, from place `1` on, without the empty places. For an empty row and for a row that the hall does not have, the list is empty.

The program empties each list after printing it. That must not change the chart. Several halls are open at the same time. In Python the method is `place_of`.
