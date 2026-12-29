**Write the class `CabService`**, which gives riders a cab, leads every trip to its end and takes a fee for late cancelling.

The interface `MatchRule` is given: `score(distance, trips)` is a number for one free cab. **The lowest score gets the trip**; on a tie, the cab added first. `distance` is `|x1 - x2| + |y1 - y2|` from the cab to the pickup point, `trips` is how many trips this cab has finished. The rules are the program's.

- `CabService(rule)`: a service without cabs.
- `addCab(cab, x, y)`: adds a free cab; false if the name is known.
- `request(rider, x, y, now)`: starts a trip and returns its number: 1, 2, 3, … It returns `0`, and uses up no number, when no cab is free or the rider has a trip that is not over.
- `arrive(trip)`: `coming` becomes `waiting`; the cab now stands at the pickup point.
- `start(trip)`: `waiting` becomes `riding`.
- `finish(trip, x, y)`: `riding` becomes `finished`. The cab stands at `x y` and is free. Returns the fare: `40`, plus `12` for each unit of distance from the pickup point, plus all the fees the rider owes, which are then paid.
- `cancel(trip, now)`: the rider cancels. In `coming` the fee is `0` up to `120` seconds after the trip got its present cab, then `30`. In `waiting` it is `50`. The trip is `cancelled`, the cab is free, and the fee is returned and owed.
- `giveUp(trip, now)`: the driver gives up, in `coming` or `waiting`. His cab is free, and the trip goes at once to the best free cab that has not given it up before, and is `coming` again. If there is none, the trip is `cancelled` without a fee. Returns true either way.
- `show(trip)`: the state and the cab that has the trip or had it last, as in `coming c1`; `unknown` for an unknown trip.
- `owes(rider)`: the fees still owed, `0` for an unknown rider.

In any other state, or for an unknown trip, `arrive`, `start` and `giveUp` return false, `finish` and `cancel` return `-1`, and nothing changes. A cab moves only at `arrive` and `finish`.

The program runs several services side by side. In Python the methods are `add_cab` and `give_up`.
