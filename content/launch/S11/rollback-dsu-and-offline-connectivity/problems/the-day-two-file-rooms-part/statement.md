`n` rooms are joined by `m` two-way doors. On day `1` door `1` is bricked up, on day `2` door `2`, and so on until day `d`; doors `d+1` to `m` are never touched. Two rooms are **linked** if one can walk between them through open doors, and a room is always linked to itself.

**For each of the `k` pairs of rooms, find the first day after whose work the two rooms are no longer linked.** Print `0` if they are not linked even before day `1`, and `-1` if they are still linked after day `d`.

Write the function `partDays(n, d, doors, pairs)` (in Python and C: `part_days`) that returns the `k` answers.
