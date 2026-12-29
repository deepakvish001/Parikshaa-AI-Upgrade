A building has `n` rooms and `m` two-way doors, and some rooms have a stairway to the street. Door `i` joins rooms `u` and `v` and needs key `c`; if `c = 0` it has no lock and is always open. Keys are numbered `1` to `k`, and one key may open many doors.

**For each key `c` from `1` to `k`, find the number of stranded rooms when only key `c` is lost.**

- If key `c` is lost, every door that needs it stays shut; all other doors can be used.
- A room is **stranded** if no path of usable doors leads from it to a room with a stairway.

Write the function `strandedRooms(n, k, doors, stairs)` (in Python and C: `stranded_rooms`) that returns the `k` numbers.
