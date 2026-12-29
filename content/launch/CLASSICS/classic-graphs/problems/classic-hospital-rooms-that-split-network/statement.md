**Find all critical rooms, in increasing order of their numbers.** A room is **critical** if closing it leaves some two of the other rooms with no way to reach each other.

There are `n` rooms, numbered `1` to `n`, joined by `m` corridors that work in both directions; at first every room can reach every other room. While a room is closed, nobody can enter it or walk through it.

Write the function `criticalRooms(n, corridors)` (in Python and C: `critical_rooms`) that returns them.
