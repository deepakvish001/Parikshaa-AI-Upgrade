The town record room has `n` file rooms joined by `m` doors. A door can be used in both directions. Repairs have begun: on day `1` the workmen brick up door `1`, on day `2` door `2`, and so on until day `d`. Doors `d+1` to `m` are never touched.

Two rooms are **linked** if a clerk can walk from one to the other through doors that are still open. A room is always linked to itself.

You are given `k` pairs of rooms. **For each pair, find the first day after whose work the two rooms are no longer linked.** Print `0` if they are not linked even before day `1`, and `-1` if they are still linked after day `d`.

Write the function `partDays(n, d, doors, pairs)` (in Python and C: `part_days`) that returns the `k` answers.
