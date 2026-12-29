**Build the class `DutyList`** that hands out, one at a time, **all teams of exactly `k` students in dictionary order**. `names` holds the students' letters in alphabetical order, and each team is written as its letters in alphabetical order. There are too many teams to write them all down in advance.

- `DutyList(names, k)` starts before the first team.
- `next()` returns the next team. If no team is left, it returns `-`.
- `hasNext()` says whether a team is still left.

In Python the methods are `next_team()` and `has_next()`. In C write `duty_init`, `duty_next` and `duty_has_next`.
