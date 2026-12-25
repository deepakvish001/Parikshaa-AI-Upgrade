A hostel has `n` rooms joined by `n - 1` corridors, and every room can be reached from every other. The fest committee wants every room to hear its announcements.

In any room you may put **one speaker**, small or big, or nothing. A **small** speaker is heard in its own room and in every room **1 corridor** away. A **big** speaker is heard up to **2 corridors** away. Fixing a small speaker in room `i` costs `p[i]` rupees, and fixing a big one there costs `q[i]` rupees.

**Find the smallest total cost so that every room hears at least one speaker.**

Write the function `cheapestSpeakers(n, p, q, corridors)` (in Python and C: `cheapest_speakers`) that returns it.
