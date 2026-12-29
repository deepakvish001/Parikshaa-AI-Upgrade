**Find all trap rooms, in increasing order.**

- There are `n` rooms, numbered `1` to `n`, and `m` **one-way** corridors. A corridor `u v` lets you walk from room `u` to room `v`, but not back.
- A room is a **trap** if at least one corridor leads **into** it and no corridor leads **out** of it.

Write `trapRooms(n, a, b)` (in Python and C: `trap_rooms`). Corridor `i` goes from `a[i]` to `b[i]`. It returns the sorted list of trap rooms.
