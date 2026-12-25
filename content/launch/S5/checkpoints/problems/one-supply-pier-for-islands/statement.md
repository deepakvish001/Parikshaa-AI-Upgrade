There are `n` islands along one straight sea route. Island `i` is at distance `pos[i]` from the lighthouse, and `people[i]` people live on it.

The government will build **one** supply pier on one of these islands. Every week, one small boat per person goes from that person's island to the pier. The **total sailing** is the sum, over all people, of the distance between their island and the pier island.

**Choose the pier's position so that the total sailing is as small as possible.** If several positions give the same smallest total, take the smallest position. Two islands may be at the same position.

Write the function `bestPier(pos, people)` (in Python and C: `best_pier`) that returns the position and the total sailing.
