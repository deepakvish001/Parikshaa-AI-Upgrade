On fest night, chairs were moved around the hostel. There is a list of `n` moves. Move `i` took **one** chair from room `from[i]` to room `to[i]`. All chairs look the same, and every room had enough of them.

In the morning the warden wants every room to have **as many chairs as it had before the fest**. She does not care which chair goes where.

A helper carries one chair at a time. The floor of room `x` is `x / 100`, rounded down. Carrying a chair to another room on the **same floor** takes `1` minute. Carrying it to a room on a **different floor** takes `3` minutes, whichever two floors they are. Walking with empty hands takes no time.

**Find the smallest total number of minutes of carrying.**

Write the function `carryMinutes(from_room, to_room)` (in Python and C: `carry_minutes`) that returns it.
