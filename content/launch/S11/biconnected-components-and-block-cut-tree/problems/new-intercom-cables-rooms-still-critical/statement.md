A stage crew has an intercom in each of the `n` rooms of a theatre. At the start, `n - 1` cables join the rooms so that every room can talk to every other room, directly or through other rooms. A cable works both ways.

A room is **critical** if, when its intercom is switched off (its cables stop working too), some two other rooms can no longer talk.

To be safer, the crew lays `q` new cables, one after another. A new cable joins two different rooms, and it stays for good. **After each new cable, report how many rooms are critical.**

Two rooms may get more than one cable between them.

Write the function `criticalRooms(n, cables, added)` (in Python and C: `critical_rooms`) that returns one count after each added cable.
