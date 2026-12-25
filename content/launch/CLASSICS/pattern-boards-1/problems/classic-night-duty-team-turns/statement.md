A hostel has some students, each known by one letter. `names` holds their letters in alphabetical order. Every night a team of exactly `k` of them is on duty, and each team is written as its letters in alphabetical order.

The warden goes through **all possible teams in dictionary order**, one by one. There are too many teams to write them all down in advance.

**Build the class `DutyList`** that hands out the teams one at a time:
- `DutyList(names, k)` starts before the first team.
- `next()` returns the next team. If no team is left, it returns `-`.
- `hasNext()` says whether a team is still left.

In Python the methods are `next_team()` and `has_next()`. In C write `duty_init`, `duty_next` and `duty_has_next`.
