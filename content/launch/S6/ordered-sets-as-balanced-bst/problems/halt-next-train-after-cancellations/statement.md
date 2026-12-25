At a small railway halt, the station master keeps a list of departure times. A time is the second of the day, from `0` to `86399`, and the same list repeats every day. Trains get added and cancelled, and passengers keep asking about the next one.

There are `q` requests, handled in order:

- `add t`: a train at second `t` joins the list. If that time is already listed, nothing changes.
- `cancel t`: the train at second `t` leaves the list. If it is not listed, nothing changes.
- `ask t`: a passenger arrives at second `t`.

**For every `ask`, give the first listed time that is `t` or later. If no train is left today, give the earliest listed time (tomorrow's first train). If the list is empty, give `-1`.** The list is empty at the start.

Write the function `nextTrains(queries)` (in Python and C: `next_trains`) that returns the answers to the `ask` requests in order.
