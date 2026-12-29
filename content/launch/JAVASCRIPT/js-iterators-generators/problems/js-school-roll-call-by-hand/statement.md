**Write the class `RollCall`** with `new RollCall(first, step, last)`, so that its objects are **iterable**, and write `next()` yourself (no `function*`). The roll numbers are `first`, `first + step`, `first + 2*step`, ..., never past `last`.

- `roll[Symbol.iterator]()` gives a new iterator that starts at `first`. Iterators do not disturb each other.
- `it.next()` returns `{ value, done: false }` for the next roll number. After the last one it returns `{ value: undefined, done: true }`, every time it is called again.
- An iterator is iterable too: `it[Symbol.iterator]()` returns `it` itself.

The driver keeps iterators in slots `0`, `1`, `2` and runs these commands: `make s` (put a new iterator in slot `s`), `next s` (call `next()` once), `take k` (a `for...of` over the object, stopping after `k` numbers), `rest s k` (a `for...of` over the iterator in slot `s`, stopping after `k` numbers).
