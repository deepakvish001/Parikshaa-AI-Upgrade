**Write the class `Match`** for a hockey tournament: the score decides which status the match may go to next.

The enum `Status` is given, in this order: `SCHEDULED`, `PLAYING`, `EXTRA_TIME`, `SHOOTOUT`, `FINISHED`, `ABANDONED`.

`Match(home, away, knockout)`: two team names, and true when the match must have a winner. It starts as `SCHEDULED`.

The allowed moves:

- `SCHEDULED` to `PLAYING`
- `PLAYING` to `EXTRA_TIME`: knockout and the goals are level
- `PLAYING` to `FINISHED`: not knockout, or the goals are not level
- `EXTRA_TIME` to `SHOOTOUT`: the goals are level
- `EXTRA_TIME` to `FINISHED`: the goals are not level
- `SHOOTOUT` to `FINISHED`: the shootout goals are not level
- to `ABANDONED` from every status except `FINISHED` and `ABANDONED`

The methods:

- `status()`
- `allowed()`: a new list of the statuses allowed now, in the enum's order
- `moveTo(status)`: true if it was allowed and done, else false and nothing changes
- `goal(team)`: one goal more. In `PLAYING` and `EXTRA_TIME` it counts for the goals, in `SHOOTOUT` for the shootout goals only. In any other status, or for a team that does not play here, it returns false.
- `cancelGoal(team)`: takes back one goal **of the count that `goal` would raise now**. False where `goal` is false, and when that count is `0`.
- `score()` and `shootout()`: texts such as `2-1`, home first
- `winner()`: the winner's name when `FINISHED`; `-` before that, after `ABANDONED` and for a draw. The shootout decides when the goals are level.

In Python the methods are `move_to` and `cancel_goal`.
