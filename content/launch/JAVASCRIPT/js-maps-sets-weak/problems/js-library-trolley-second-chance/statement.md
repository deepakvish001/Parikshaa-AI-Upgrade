Returned books wait on a trolley that is `limit` units wide. The trolley is a line: the book touched longest ago is at the **front**, the latest at the **end**. Each book has a code, a width, and may wear a star.

**Write the class `Trolley`** with `new Trolley(limit)` and:

- `put(code, width)`: returns an array of the codes thrown off, in the order they fall. A book wider than `limit` is refused: nothing changes and the array is empty. Otherwise, if the book is already on the trolley, lift it off first (it keeps its star). Then, while the new book does not fit, take the front book. If it has a star, remove the star and put it at the end; if not, throw it off. Then put the new book at the end.
- `read(code)`: returns the width and moves the book to the end, or returns `-1` if it is not there.
- `star(code)`: gives the book a star without moving it. Returns `true`, or `false` if it is not there. A second star changes nothing.
- `codes()`: returns an array of the codes from front to end.

Use a `Map`: it remembers the order in which keys were added.
