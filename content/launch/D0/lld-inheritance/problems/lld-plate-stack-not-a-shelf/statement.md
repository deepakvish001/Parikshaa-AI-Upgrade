**Write the class `PlateStack`**: a pile of plates with a limit, where a plate can be put and taken only at the top.

The class `Shelf` is given: a row of plates with `add(plate)`, `insertAt(index, plate)`, `removeAt(index)`, `get(index)` and `size()`. Use it inside your class. But **a `PlateStack` must not be a `Shelf`**: whoever holds a stack must have no way to push a plate in under the others.

`PlateStack(limit)` starts empty and has these methods. A plate is a whole number from `1`.

- `push(plate)` puts one plate on top and returns `true`. When `limit` plates are there, it returns `false` and nothing changes.
- `pushAll(plates)` puts the plates of a list on, the first one first, and returns `true`. When they do not **all** fit, it puts on none and returns `false`.
- `pop()` takes the top plate off and returns it; `top()` only returns it. Both return `0` on an empty stack.
- `size()` returns how many plates are there, `room()` how many more fit.
- `pushed()` returns how many plates were ever put on this stack, in any way. Plates taken off later still count.
- `fromTop()` returns a new list of the plates, the top one first.
- `moveTo(other, count)` moves `count` plates to another `PlateStack`, one after the other from the top, so they lie there in turned order. It returns `true`. When fewer than `count` are here or they do not all fit there, it moves none and returns `false`. `other` is never the stack itself.

In Python the names are `insert_at`, `remove_at`, `push_all`, `from_top` and `move_to`.
