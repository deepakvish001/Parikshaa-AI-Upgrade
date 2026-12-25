An architect's wall is a row of `n` panels numbered `1` to `n`, each number once. They stand in the wrong order: the panel at place `i` is `p_i`.

The crane makes one kind of **move**. It picks **two sections** of the wall that do not overlap, places `a..b` and places `c..d` with `a ≤ b < c ≤ d`, and **exchanges them**. The sections may have different lengths. The panels inside a section keep their order, and the panels between the two sections stay between them.

**Put the panels in the order `1, 2, ..., n` with as few moves as possible, and list the moves.** Any list with the smallest number of moves is accepted.

Write the function `swapSections(p)` (in Python and C: `swap_sections`) that returns the moves, each as `a, b, c, d`. In C it writes four numbers per move into `moves` and returns the number of moves.
