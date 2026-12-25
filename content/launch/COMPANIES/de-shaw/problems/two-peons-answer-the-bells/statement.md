A long school corridor has rooms at positions on a line. Two peons, Ramu and Shyam, stand at positions `p` and `q`. During the day `n` bells ring, one after another. Bell `i` rings in the room at position `rooms[i]`.

Each bell must be answered by **exactly one** peon, who walks from where he stands to that room and stays there. Bells are answered **in the given order**. The other peon does not move. Walking from `x` to `y` costs `|x - y|` steps. Both peons may stand at the same position.

One rule keeps it fair: **the same peon may not answer more than `L` bells in a row.**

**Find the smallest total number of steps needed to answer all bells.**

Write the function `fewestSteps(L, p, q, rooms)` (in Python and C: `fewest_steps`).
