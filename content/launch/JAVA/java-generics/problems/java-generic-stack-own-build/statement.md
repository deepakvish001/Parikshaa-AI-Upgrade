Write the generic class `Pile<T>`, a pile where new things go on **top** and only the top can be taken away.

- `void push(T item)`: put `item` on top.
- `T pop()`: remove the top item and return it; `null` if empty.
- `T look(int depth)`: the item at that depth, without removing it. Depth `1` is the top, `2` the one under it. `null` if there are fewer than `depth` items.
- `int size()`: how many items.

The program makes a `Pile<Integer>` (plate numbers) and a `Pile<String>` (names on chits) and uses both at once. A pile has no fixed limit.
