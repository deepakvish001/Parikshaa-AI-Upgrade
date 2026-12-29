**Write the classes `Station`, `Line` and `Planner`**, so that a trip is found by going from station to line to station.

`Station(name)`: `name()`, and `lines()`, the `Line` objects that stop here, in the order in which they came to the station.

`Line(name)`: `name()`, and

- `addStation(station)` puts the station at the end of the line. It returns false when it is on the line already.
- `removeStation(station)` takes it off. It returns false when it is not on the line.
- `stations()`: the `Station` objects in the order of the line.

`Station` and `Line` must always agree. Trains run both ways and stop everywhere, so from a station you reach every other station of its lines without a change.

The interface `Ticket` is given: `validOn(line)` says whether a line may be used. The program has its own ticket, and its answers may change between calls.

`Planner()`:

- `route(start, end, ticket)`: the `Line` objects of a trip, in order, with the **fewest changes**. Among such trips it is the one whose first line has the alphabetically smallest name, then the second line, and so on. The list is empty when `start` is `end` or when there is no trip.
- `reach(start, changes, ticket)`: the `Station` objects that can be reached with at most `changes` changes, by name in alphabetical order, without `start`.

One `Planner` serves several maps. Two maps may have stations and lines with the same names; these are different objects.

In Python the methods are `add_station`, `remove_station` and `valid_on`. You may add methods of your own.
