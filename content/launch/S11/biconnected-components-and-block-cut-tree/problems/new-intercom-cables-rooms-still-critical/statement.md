There are `n` rooms. At the start, `n - 1` cables join them so that every room can talk to every other room, directly or through other rooms. A cable works both ways.

A room is **critical** if, when it is switched off (its cables stop working too), some two other rooms can no longer talk.

Then `q` new cables are laid one after another. A new cable joins two different rooms, and it stays for good. Two rooms may get more than one cable between them.

**After each new cable, report how many rooms are critical.**

Write the function `criticalRooms(n, cables, added)` (in Python and C: `critical_rooms`) that returns one count after each added cable.
