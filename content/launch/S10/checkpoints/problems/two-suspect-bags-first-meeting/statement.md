For each pair of bags, find when and where they first meet on the belts.

- `n` junctions and `n − 1` belts form a tree. A bag moves **one belt per second**, never stopping or turning back.
- The first bag enters at junction `a` at second `t` and rides to `b`. The second enters at `c` at second `u` and rides to `d`.
- A bag is in the area from its entry second to the second it reaches its last junction, both included.
- They **meet** when at the same place at the same moment: at a junction, or at one point inside a belt.

There are `q` such pairs. **For each, find the first moment they meet and where.** If never, answer `-1`.

Write the function `firstMeetings(n, edges, queries)` (in Python and C: `first_meetings`).
