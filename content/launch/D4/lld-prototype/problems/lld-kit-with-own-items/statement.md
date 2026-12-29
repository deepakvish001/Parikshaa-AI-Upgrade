**Write the class `Kit`**, a first-aid kit that can be cloned, where every kit has items of its own.

The class `Item` is given. An item has a `name` and a `count`, and `use(n)` takes `n` pieces out of it.

- `Kit(name)` starts empty; `name()` returns its name.
- `add(item)` puts this `Item` object at the end of the kit and returns `true`. If the kit already has an item with that name, nothing changes and it returns `false`.
- `find(name)` returns the kit's own `Item` object with that name, or `null` when there is none. The program calls `use` on it, and the kit then holds fewer pieces.
- `remove(name)` takes the item out and returns `true`, or returns `false` when there is none.
- `items()` returns a list of the kit's items in the order of adding. **The list belongs to the caller**: the program empties it after printing, and the kit must not lose anything.
- `clone(name)` returns a new kit with the new name and the same items, in the same order and with the same counts as now.

After `clone`, nothing done to one kit or to its items may be seen in the other: not `add`, not `remove`, and not `use` on an item.

An item with count `0` stays in the kit. In Python `null` is `None`.
