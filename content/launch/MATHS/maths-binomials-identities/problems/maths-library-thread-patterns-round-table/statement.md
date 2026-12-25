The town library has a round reading table with `2n` chairs, equally spaced. For book week the librarian ties `n` threads. Each thread joins two chairs, **every chair holds exactly one thread end**, and **no two threads cross**.

The table has no first chair, and it can be turned. So two ways of tying are the **same pattern** if turning the table by some number of chairs makes them identical. The table cannot be flipped over, so mirror images may be different patterns.

**Count the different patterns, modulo `1000000007`.** There are `t` questions, one for each value of `n`.

Write the function `threadPatterns(queries)` (in Python and C: `thread_patterns`) that returns one answer for each `n`.
