A hostel has `n` students, numbered `1` to `n`, and a list of `m` friendships. A friendship works both ways. The warden wants to introduce student `s` to new people.

A student `x` is **worth introducing** if `x` is not `s`, `x` is not already a friend of `s`, and at least one friend of `s` is also a friend of `x`.

**Count the students worth introducing.** A student counts only once, even with many common friends.

Write the function `countSuggestions(n, edges, s)` (in Python and C: `count_suggestions`) that returns the count.
