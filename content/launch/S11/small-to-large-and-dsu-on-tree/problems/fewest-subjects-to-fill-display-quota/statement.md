A city library system is a tree of `n` branches. Branch `1` is the head office, and branch `i > 1` reports to branch `parent[i]`. Each branch owns one rare book, on subject `subject[i]`.

Branch `v` wants a display of at least `quota[v]` rare books. It may borrow only from **its own area**: itself and all branches below it. To keep the display focused, it picks some subjects and then may take every book of those subjects in its area.

**For every branch `v`, find the fewest subjects it must pick to get at least `quota[v]` books.** If its whole area has fewer than `quota[v]` books, the answer is `-1`.

Each branch is answered on its own: no book is used up by another display.

Write the function `minSubjects(n, parent, subject, quota)` (in Python and C: `min_subjects`) that gives the answers for branches `1, 2, ..., n`.
