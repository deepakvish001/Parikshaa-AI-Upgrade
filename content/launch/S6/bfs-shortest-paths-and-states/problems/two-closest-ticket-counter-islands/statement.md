A lake has `n` islands joined by `m` two-way ferry routes. Some `k` islands have a ticket counter. The ferry office thinks two counters are standing too close together, and wants to know how close the closest two are.

The distance between two islands is the fewest ferry rides needed to go from one to the other. **Find the smallest distance between two different counter islands.** If no two counter islands can reach each other, or there is only one counter, the answer is `-1`.

Write the function `closestCounters(n, routes, counters)` (in Python and C: `closest_counters`) that returns this number.
