A bus has `N` seats, numbered `1` to `N`, and the waiting list holds at most `W` people. **Write the booking desk** as the class `BusDesk(N, W)`.

In the waiting list **all senior citizens come first**, then the others; inside each group, the earlier booking is ahead.

`BOOK name s` (method `book`): `s` is `1` for a senior citizen, else `0`.
- If a seat is free, give the **smallest free seat**: `CONFIRMED id seat`.
- Else, if fewer than `W` people are waiting, add the person: `WAITING id pos` (`pos` is the place in the list, from 1).
- Else: `SOLD OUT`. No id is used.

Ids are `1, 2, 3, ...` in the order of accepted bookings.

`CANCEL id` (method `cancel`):
- `NOT FOUND` if this id was never given.
- `ALREADY CANCELLED` if it was cancelled before.
- If the ticket held a seat and somebody waits, the first in the list takes that seat at once: `CANCELLED id MOVED other seat`.
- Otherwise: `CANCELLED id`.

`STATUS id` (method `status`): `CONFIRMED seat`, `WAITING pos`, `CANCELLED` or `NOT FOUND`.

`AT k` (method `at`): `id name` of the person at place `k` of the waiting list, or `NOBODY`.

`REPORT` (method `report`): `confirmed waiting cancelled`, the number of tickets now in each state.
