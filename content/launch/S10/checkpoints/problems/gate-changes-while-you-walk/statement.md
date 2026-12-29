Find the earliest minute `t ≤ E` at which Kabir is at the gate where his flight boards at that minute.

- `n` gates and `m` two-way walkways; every gate is reachable.
- Kabir is at gate `s` at minute `0`. **Every minute he must walk exactly one walkway** to a neighbour. He may turn back and reuse walkways.
- There are `k` announcements: from minute `from[i]` the flight boards at `gate[i]`, until the next one. The last stays. Boarding closes after minute `E`.

**Find the earliest such `t`.** He knows all announcements and may choose his route. Print `-1` if impossible.

Write the function `earliestBoarding(n, edges, s, E, from, gate)` (in Python and C: `earliest_boarding`).
