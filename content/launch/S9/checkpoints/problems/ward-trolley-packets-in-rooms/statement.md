**Find how many rooms have a packet after all commands, and the room where the trolley stands.**

Rooms `1` to `n` are in a row. The trolley starts in room `1`, facing room `n`, and no room has a packet. It follows the commands from left to right:

- `F`: move one room in the facing direction. If there is no room ahead, it first turns around and then moves. If `n = 1`, it stays.
- `T`: turn around without moving.
- `D`: if the room has no packet, leave one. If it has one, take it back.

Write the function `trolleyRun(n, commands)` (in Python and C: `trolley_run`) that returns these two numbers.
