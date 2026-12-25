A village library receives a mixed pile: books, comics, paper notes and token numbers. Each shelf keeps only its own kind. A `Comic` is also a `Book`.

**Write the class `Shelf<T>`.** At run time Java forgets what `T` was, so the shelf is given the class of its items.

- `Shelf(Class<T> type)` makes an empty shelf.
- `boolean offer(Object item)` keeps `item` and returns `true` if it is a `type` (a subclass counts). `null` and other things are refused.
- `int size()` is the number of items kept.
- `T get(int i)` is item number `i`, counted from 0, in the order of arrival.
- `T[] toArray()` returns a **new** array whose real type is `type[]`, with all kept items in order. Changing it must not change the shelf.

The program around the class is written for you. It has four shelves: `B` for `Book`, `C` for `Comic`, `W` for `String` (notes) and `I` for `Integer` (tokens).
