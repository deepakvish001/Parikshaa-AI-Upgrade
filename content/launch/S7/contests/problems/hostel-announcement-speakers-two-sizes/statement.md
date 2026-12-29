Place speakers in a tree of rooms so that every room hears at least one, at the smallest total cost.

- There are `n` rooms joined by `n - 1` corridors, and every room can reach every other.
- A room may get **one speaker**, small or big, or nothing.
- A **small** speaker is heard in its room and in every room **1 corridor** away. A **big** one is heard up to **2 corridors** away.
- A small speaker in room `i` costs `p[i]` rupees, a big one `q[i]` rupees.

**Return the smallest total cost.**

Write the function `cheapestSpeakers(n, p, q, corridors)` (in Python and C: `cheapest_speakers`) that returns it.
