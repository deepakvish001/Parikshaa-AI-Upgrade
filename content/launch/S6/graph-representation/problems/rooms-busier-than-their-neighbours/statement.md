**Count the rooms that need a prefect.**

- There are `n` rooms, numbered `1` to `n`, and `m` corridors. Each joins two different rooms and no pair is joined twice.
- The **doors** of a room are the corridors that end at it.
- A room needs a prefect if it has **strictly more doors than the average** number of doors of the rooms next to it.
- A room with no door needs no prefect.

For example, a room with 3 doors whose neighbours have 1, 3 and 4 doors needs one: the average is 8/3, which is less than 3.

Write `busyRooms(n, a, b)` (in Python and C: `busy_rooms`). Corridor `i` joins `a[i]` and `b[i]`.
