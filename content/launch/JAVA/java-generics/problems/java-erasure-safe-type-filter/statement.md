Write the class `Shelf<T>`, which keeps only its own kind of item. At run time Java forgets `T`, so the shelf is given the class of its items.

- `Shelf(Class<T> type)`: an empty shelf.
- `boolean offer(Object item)`: keep `item` and return `true` if it is a `type` (a subclass counts). `null` and other things are refused.
- `int size()`: items kept.
- `T get(int i)`: item number `i`, from 0, in order of arrival.
- `T[] toArray()`: a **new** array whose real type is `type[]`, with all items in order. Changing it must not change the shelf.

The program has four shelves: `B` for `Book`, `C` for `Comic` (a `Comic` is also a `Book`), `W` for `String` and `I` for `Integer`.
