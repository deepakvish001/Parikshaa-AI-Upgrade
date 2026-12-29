Two peons, Ramu and Shyam, stand at positions `p` and `q` on a line. `n` bells ring one after another; bell `i` rings in the room at position `rooms[i]`. **Find the smallest total number of steps needed to answer all bells.**

- Each bell is answered by **exactly one** peon, who walks to that room and stays there. The other does not move.
- Bells are answered **in the given order**.
- Walking from `x` to `y` costs `|x - y|` steps.
- Both peons may stand at the same position.
- **The same peon may not answer more than `L` bells in a row.**

Write the function `fewestSteps(L, p, q, rooms)` (in Python and C: `fewest_steps`).
