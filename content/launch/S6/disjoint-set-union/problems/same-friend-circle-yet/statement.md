A new batch of `n` students has joined a hostel. At first nobody knows anybody. Two things happen, one after another:

- `1 a b`: students `a` and `b` become friends.
- `2 a b`: the warden asks if `a` and `b` are in the same **friend circle**.

Two students are in the same circle if you can go from one to the other through a chain of friends. A student is always in their own circle.

**For every question, answer `yes` or `no`, using only the friendships made before that question.**

Write the function `sameCircle(n, events)` (in Python and C: `same_circle`) that returns the answers in order.
