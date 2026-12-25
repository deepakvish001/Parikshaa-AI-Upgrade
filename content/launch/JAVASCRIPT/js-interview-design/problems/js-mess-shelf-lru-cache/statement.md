The mess keeps jars on a shelf that has room for `cap` units. Each jar takes its own number of units. When a new jar does not fit, the cook removes the jar that was **used least recently**, again and again, until it fits.

**Write the class `ShelfCache`.** `new ShelfCache(cap)` makes an empty shelf.

- `get(name)` returns the jar's value and marks the jar as just used; `-1` if it is not there.
- `peek(name)` returns the same answer but does **not** change which jar was used when.
- `put(name, value, size)` stores the jar as just used and returns an array with the names of the jars removed to make room, in the order removed.

If `name` is already on the shelf, `put` first takes the old jar off (its size is freed and it is not listed), then stores the new one. If `size > cap`, nothing is stored and nothing else is removed, but an old jar of that name is still gone; return `[]`.

The program around the class uses two shelves.
