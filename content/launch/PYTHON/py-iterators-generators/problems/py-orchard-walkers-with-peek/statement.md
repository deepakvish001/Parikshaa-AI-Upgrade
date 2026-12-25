An orchard is a list `rows` of rows of trees; each tree has a number of fruits, and all rows are equally long. A walker counts trees in a snake path: row 1 left to right, row 2 right to left, row 3 left to right, and so on. Several workers walk **at the same time**, each at their own place.

**Write `Orchard(rows)` and the class of its walkers.** `iter(orchard)` returns a new walker that starts at the first tree. A walker has:

- `__next__`: the fruits of its next tree; raises `StopIteration` when no tree is left.
- `__iter__`: returns the walker itself.
- `peek()`: what `__next__` would give now, without moving, or `-1` if no tree is left.

The orchard is live: fruit numbers change and new rows are appended to the same list. A walker sees this. But a walker that has once raised `StopIteration` is finished for ever: `peek()` gives `-1` even after new rows. A `-1` from `peek` alone does not finish it.

The program around it is written for you.
