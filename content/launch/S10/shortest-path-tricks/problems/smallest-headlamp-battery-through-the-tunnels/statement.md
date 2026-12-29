You walk from junction `1` to junction `n` of a tunnel with a headlamp. **Find the smallest battery size `B` with which you can reach junction `n` within `T` minutes of walking**, or `-1` if no battery is large enough.

- Tunnels can be walked both ways. A tunnel of length `len` takes `len` minutes, and the headlamp burns for all those minutes.
- The battery holds `B` minutes of light. It is full at the start.
- Some junctions have a **charging room**. Every time you reach one, the battery is filled to `B` again, instantly.
- You may never walk in the dark. The light may run out exactly as you reach a junction with a charging room, or junction `n`.
- You may pass any junction or tunnel more than once.

Write the function `smallestBattery(n, rooms, tunnels, limit)` (in Python and C: `smallest_battery`) that returns this number.
