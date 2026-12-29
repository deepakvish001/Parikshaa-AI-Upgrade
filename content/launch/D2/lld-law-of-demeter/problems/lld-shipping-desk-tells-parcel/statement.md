**Clean up `Desk` and `Parcel`**, so that the desk only tells an item to move and the item decides whether it can.

In your editor the desk looks at the parcel's label, seal and route, decides, and changes the position itself; the same lines stand there twice. Now there is a customs rule, and items that are not parcels.

The interface `Movable` is given: `moveOn()` goes one place further and returns true, or changes nothing and returns false; `place()` returns the place now.

`Parcel(route)` is a `Movable`. `route` is a list of two or more places; the parcel starts at the first one, open and without a label. It must not notice when the caller changes that list later.

- `stickLabel()` puts the label on, for good.
- `close()` closes the parcel and returns true; without a label it stays open and returns false. A closed parcel stays closed: true.
- `open()` opens it.
- `moveOn()` works only when the parcel is closed and not at its last place. **On arriving at `customs` it is opened**, so it must be closed again before it moves on.

`Desk()`:

- `take(name, item)` keeps any `Movable` and returns true; false, with no change, if the name is taken.
- `send(name)` tells this item to move **once** and returns its answer; false for an unknown name.
- `sendAll()` tells every item once, in the order they were taken, and returns the list of the names that moved.
- `moved()` returns how many moves succeeded in all, by both ways.
- `where(name)` returns the item's place, or `unknown`.

The program has its own `Movable`, `Envelope`: it has no label and no seal, and until its last place it refuses every first telling and moves on the second.

In Python the names are `move_on`, `stick_label` and `send_all`. In C++ the route comes as a `shared_ptr` to the caller's list.
