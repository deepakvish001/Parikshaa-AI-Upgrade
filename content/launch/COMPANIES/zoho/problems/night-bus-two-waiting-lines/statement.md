A night bus has `N` seats, numbered `1` to `N`. The waiting list holds at most `W` people. **Write the booking desk** as the class `BusDesk(N, W)`.

The waiting list has one order: **all waiting senior citizens come first**, then all the others. Inside each group, the one who booked earlier is ahead.

`BOOK name s` (method `book`): `s` is `1` for a senior citizen, else `0`.
- If a seat is free, give the **smallest free seat**: `CONFIRMED id seat`.
- Else, if fewer than `W` people are waiting, add the person: `WAITING id pos`, where `pos` is the place in the waiting list, counted from 1.
- Else: `SOLD OUT`. No id is used.

Ids are `1, 2, 3, ...` in the order of accepted bookings.

`CANCEL id` (method `cancel`):
- `NOT FOUND` if this id was never given.
- `ALREADY CANCELLED` if it was cancelled before.
- If the ticket held a seat and somebody waits, the first in the waiting list takes that seat at once: `CANCELLED id MOVED other seat`.
- In every other case: `CANCELLED id`.

`STATUS id` (method `status`): `CONFIRMED seat`, `WAITING pos`, `CANCELLED` or `NOT FOUND`.

`AT k` (method `at`): `id name` of the person at place `k` of the waiting list, or `NOBODY` if there is no such place.

`REPORT` (method `report`): `confirmed waiting cancelled`, the number of tickets now in each state.
