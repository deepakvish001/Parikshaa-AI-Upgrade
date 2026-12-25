A terminal has `n` gates joined by `m` walkways. Every walkway can be used in both directions, and from any gate you can reach any other.

Kabir is on a long phone call, and he cannot talk standing still. At minute `0` he is at gate `s`. **Every minute he must walk along exactly one walkway** to a neighbouring gate. He may turn back and reuse walkways as often as he likes.

His flight's gate keeps changing. The display shows `k` announcements: from minute `from[i]` the flight boards at gate `gate[i]`, until the next announcement replaces it. The last announcement stays. Boarding closes after minute `E`.

**Find the earliest minute `t ≤ E` at which Kabir is standing at the gate where the flight boards at minute `t`.** He may choose his route knowing all announcements. Print `-1` if it cannot be done.

Write the function `earliestBoarding(n, edges, s, E, from, gate)` (in Python and C: `earliest_boarding`).
