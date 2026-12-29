From a log of entries and exits, find the member who spent the most total minutes inside.

The lines are in time order. `I t id` means member `id` came in at minute `t`, and `O t id` means member `id` went out at minute `t`. The library closes at minute `close`.

These mistakes must be ignored:

- an `I` line for a member who is already inside,
- an `O` line for a member who is not inside.

A member still inside at closing time is counted up to `close`.

**Return the id of the member with the most total minutes inside, and that total.** Ties go to the smaller id. If nobody has more than 0 minutes, the answer is `0 0`.

Write the function `longestReader(kinds, times, ids, close)` (in Python and C: `longest_reader`) that returns the id and the total.
