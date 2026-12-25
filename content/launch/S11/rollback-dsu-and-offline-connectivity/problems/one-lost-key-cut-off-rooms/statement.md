A record building has `n` rooms and `m` doors. Door `i` joins rooms `u` and `v`, can be used both ways, and needs key `c` to open. If `c = 0`, the door has no lock and is always open. There are `k` keys, numbered `1` to `k`, and one key usually opens many doors. Some rooms have a stairway down to the street.

The watchman worries that one key may get lost. If key `c` is lost, every door that needs key `c` stays shut, and all other doors can be used. A room is **stranded** if no path of usable doors leads from it to a room with a stairway.

**For each key `c` from `1` to `k`, find the number of stranded rooms when only key `c` is lost.**

Write the function `strandedRooms(n, k, doors, stairs)` (in Python and C: `stranded_rooms`) that returns the `k` numbers.
