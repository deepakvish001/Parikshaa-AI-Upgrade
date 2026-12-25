A festival gift shop keeps two display boxes. Box `1` holds the **name** of a sweet (a `String`). Box `2` holds a **price tag** (an `Integer`). A box holds one item or nothing.

**Write one generic class `Box<T>`** that works for both:

- `boolean put(T item)`: if the box is empty, store the item and return `true`. If it is full, change nothing and return `false`.
- `T look()`: return the item and keep it. Return `null` if the box is empty.
- `T take()`: return the item and leave the box empty. Return `null` if the box is empty.
- `int filled()`: how many times `put` on this box has returned `true`.

`main` is written for you. It makes a `Box<String>` and a `Box<Integer>` and runs the orders on them.
