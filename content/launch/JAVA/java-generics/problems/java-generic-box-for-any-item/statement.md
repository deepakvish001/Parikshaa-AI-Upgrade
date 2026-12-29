Write **one generic class `Box<T>`** that holds one item or nothing. It must work for box `1`, the name of a sweet (a `String`), and box `2`, a price tag (an `Integer`).

- `boolean put(T item)`: if empty, store the item and return `true`. If full, change nothing and return `false`.
- `T look()`: return the item and keep it; `null` if empty.
- `T take()`: return the item and leave the box empty; `null` if empty.
- `int filled()`: how many times `put` on this box has returned `true`.

`main` is written. It makes a `Box<String>` and a `Box<Integer>` and runs the orders.
