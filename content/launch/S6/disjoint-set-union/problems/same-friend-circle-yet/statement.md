**For every question, answer `yes` or `no`, using only the friendships made before it.**

There are `n` students, and at first nobody knows anybody. Two things happen, one after another:

- `1 a b`: students `a` and `b` become friends.
- `2 a b`: are `a` and `b` in the same **friend circle**?

Two students are in the same circle if you can go from one to the other through a chain of friends. A student is always in their own circle.

Write `sameCircle(n, events)` (in Python and C: `same_circle`) that returns the answers in order.
