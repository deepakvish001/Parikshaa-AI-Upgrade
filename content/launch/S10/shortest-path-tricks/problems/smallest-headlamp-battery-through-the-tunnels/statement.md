Farida must walk from junction `1` to junction `n` of an old hill tunnel to repair a pump. Tunnels can be walked both ways. Walking a tunnel of length `len` takes `len` minutes, and her headlamp burns for all those minutes.

The headlamp battery holds `B` minutes of light. It is full when she starts. Some junctions have a **charging room**; every time she reaches one, the battery is filled to `B` again, instantly. She may never walk in the dark, though the light may run out exactly as she reaches a junction with a charging room, or junction `n`.

She must reach junction `n` within `T` minutes of walking. **Find the smallest `B` with which she can do it**, or `-1` if no battery is large enough. She may pass any junction or tunnel more than once.

Write the function `smallestBattery(n, rooms, tunnels, limit)` (in Python and C: `smallest_battery`) that returns this number.
