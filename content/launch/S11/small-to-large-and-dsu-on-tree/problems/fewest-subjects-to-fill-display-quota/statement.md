Branches form a tree of `n` nodes: branch `1` is the root, and branch `i > 1` reports to branch `parent[i]`. Each branch owns one rare book on subject `subject[i]`. **For every branch `v`, find the fewest subjects it must pick to get at least `quota[v]` books.** If there are not enough books, the answer is `-1`.

- Branch `v` may borrow only from **its own area**: itself and all branches below it.
- After picking some subjects it may take every book of those subjects in its area.
- Each branch is answered on its own: no book is used up.

Write the function `minSubjects(n, parent, subject, quota)` (in Python and C: `min_subjects`) that gives the answers for branches `1, 2, ..., n`.
