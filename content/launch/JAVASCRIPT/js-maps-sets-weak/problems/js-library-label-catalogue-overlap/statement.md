A library sticks labels on its book copies. Every copy is an **object** `{ title }` made by the program, and many copies have the same title: two objects are two copies.

**Write the class `Catalogue`** with:

- `tag(copy, label)`: sticks the label on the copy. Returns `true`, or `false` if it was there already.
- `untag(copy, label)`: takes it off. Returns `true`, or `false` if it was not there.
- `withdraw(copy)`: takes every label off the copy. Returns how many it had. The copy may be tagged again later.
- `compare(a, b)`: for the labels `a` and `b` returns `[both, onlyA, either]`: how many copies have both, how many have `a` but not `b`, and how many have at least one of them.
- `shared(x, y)`: returns how many labels the copies `x` and `y` both carry.

A label nobody carries has zero copies. `a` may equal `b`, and `x` may be the same object as `y`. There can be many thousands of calls, so a call must not look through every copy.
