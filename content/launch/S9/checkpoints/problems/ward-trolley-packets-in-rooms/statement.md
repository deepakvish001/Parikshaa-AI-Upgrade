A small robot trolley works at night in a hospital corridor. The corridor has rooms `1` to `n` in a row. The trolley starts in room `1`, facing room `n`. At the start no room has a medicine packet. It then follows a string of commands from left to right.

- `F`: move one room in the facing direction. If there is no room ahead, the trolley first turns around and then moves one room. If `n = 1`, it stays where it is.
- `T`: turn around without moving.
- `D`: if the current room has no packet, leave one there. If it already has a packet, take that packet back.

**Find how many rooms have a packet after all commands, and the room where the trolley stands.**

Write the function `trolleyRun(n, commands)` (in Python and C: `trolley_run`) that returns these two numbers.
