In a school, a class teacher calls roll numbers `first`, `first + step`, `first + 2*step`, ... and never goes past `last`. The list can be very long, and many teachers can read it at the same time.

**Write the class `RollCall`** with `new RollCall(first, step, last)`, so that its objects are **iterable**, and write `next()` yourself (no `function*`).

- `roll[Symbol.iterator]()` gives a new iterator that starts at `first`. Iterators do not disturb each other.
- `it.next()` returns `{ value, done: false }` for the next roll number. After the last one it returns `{ value: undefined, done: true }`, every time it is called again.
- An iterator is iterable too: `it[Symbol.iterator]()` returns `it` itself.

The driver keeps iterators in slots `0`, `1`, `2` and runs these commands: `make s` (put a new iterator in slot `s`), `next s` (call `next()` once), `take k` (a `for...of` over the object, stopping after `k` numbers), `rest s k` (a `for...of` over the iterator in slot `s`, stopping after `k` numbers).
