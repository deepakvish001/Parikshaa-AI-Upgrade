**Count the students worth introducing to student `s`.**

- There are `n` students, numbered `1` to `n`, and `m` two-way friendships.
- A student `x` is **worth introducing** if `x` is not `s`, `x` is not already a friend of `s`, and at least one friend of `s` is also a friend of `x`.
- A student counts only once, even with many common friends.

Write `countSuggestions(n, edges, s)` (in Python and C: `count_suggestions`) that returns the count.
