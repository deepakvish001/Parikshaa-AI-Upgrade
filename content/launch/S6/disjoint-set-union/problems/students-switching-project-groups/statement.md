`n` students work on projects. At first each student is a group of one. During the term, four things can happen:

- `1 x y`: the group of `x` and the group of `y` merge. If they are already one group, nothing happens.
- `2 x y`: student `x` **alone** leaves their group and joins the group of `y`. The others stay together. If `x` and `y` are already in one group, nothing happens.
- `3 x`: student `x` alone leaves their group and starts a new group of one. If `x` is already alone, nothing changes.
- `4 x`: the professor asks about `x`.

**For every question of type `4`, print the number of students in the group of `x`, and the number of groups in the whole class.** A group with no students left does not count.

Write the function `groupLedger(n, events)` (in Python and C: `group_ledger`) that returns both numbers for each question.
