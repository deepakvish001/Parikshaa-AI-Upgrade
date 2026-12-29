**Find all the rooms that every shortest walk from room `1` to room `n` passes through, in the order a visitor reaches them.**

- There are `n` rooms and `m` two-way doors.
- A **shortest walk** uses the fewest doors. There may be many such walks.
- Rooms `1` and `n` count too.

If room `n` cannot be reached, the answer is `-1`.

Write `mustPass(n, doors)` (in Python and C: `must_pass`) that returns the list of these rooms, or an empty list if room `n` cannot be reached.
