A hospital has `n` rooms, numbered `1` to `n`, joined by `m` corridors. A corridor works in both directions, and right now every room can reach every other room through corridors.

The rooms will be painted one at a time. While a room is closed, nobody can enter it or walk through it. A room is **critical** if closing it leaves some two of the other rooms with no way to reach each other.

**Find all critical rooms, in increasing order of their numbers.**

Write the function `criticalRooms(n, corridors)` (in Python and C: `critical_rooms`) that returns them.
