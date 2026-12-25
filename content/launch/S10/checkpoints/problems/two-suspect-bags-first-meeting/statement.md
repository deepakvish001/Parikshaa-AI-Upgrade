The baggage area has `n` junctions joined by `n − 1` belts, so that there is exactly one route between any two junctions. Every bag moves **one belt per second** and never stops or turns back.

Security traces two suspect bags. The first enters at junction `a` at second `t` and rides its route to junction `b`. The second enters at junction `c` at second `u` and rides to junction `d`. A bag is in the area from the second it enters to the second it reaches its last junction, both included. Then it is taken off.

The bags **meet** when they are at the same place at the same moment: at a junction, or at the same point inside a belt (they pass each other in the middle of it).

You get `q` such pairs. **For each pair, find the first moment at which the two bags meet, and where.** If they never meet, the answer is `-1`.

Write the function `firstMeetings(n, edges, queries)` (in Python and C: `first_meetings`).
