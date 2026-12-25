A shop keeps item codes on a shelf. Whoever reads the shelf opens it, and it must be noted how the reading ended.

**Write the function `openShelf(items, log)` without using `function*`.** It gives back an iterable. Every call of its `[Symbol.iterator]()` makes a **new, independent** iterator and at once calls `log("open")`.

- `next()` gives the items in order. When no item is left, the first such call logs `finished C`, the iterator is closed, and the result is done.
- `return(v)` on an open iterator logs `stopped C` and closes it. It always gives back `{ done: true, value: v }`.
- A closed iterator logs nothing more, and its `next()` only says done.

`C` is the number of items this iterator has given. The program uses your iterable with `for…of`, array destructuring, spread and by hand.
