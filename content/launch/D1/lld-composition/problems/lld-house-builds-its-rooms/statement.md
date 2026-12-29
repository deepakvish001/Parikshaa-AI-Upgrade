**Write the class `House`**, which makes its own rooms and takes them down with it.

The class `Room` is given. `new Room(name, length, width)` is a standing room. `name` is an open field, `area()` is its floor, `widen(metres)` makes it wider, `pullDown()` ends it for good, and `isStanding()` tells if it still stands.

`House()` starts with no rooms and has five methods:

- `addRoom(name, length, width)`: the house makes a new `Room` and keeps it. Returns true. If this house already has a room of that name, nothing changes and it returns false.
- `room(name)`: returns the house's own `Room` object with that name, or null (`None`, `nullptr`) when there is none.
- `area()`: the sum of the areas of its rooms **at this moment**. A house with no rooms has area `0`.
- `removeRoom(name)`: pulls that room down and forgets it. Returns true, or false when there is no such room.
- `pullDown()`: pulls down every room and forgets them all. The house is then empty, and rooms may be added again.

A forgotten name is free again: adding it makes a **new** room, and the old one stays pulled down.

The program has two houses, `a` and `b`, and a visitor. The visitor holds on to a `Room` that `room(name)` returned and later looks if it still stands.

In Python the methods are `add_room`, `remove_room`, `pull_down` and `is_standing`.
