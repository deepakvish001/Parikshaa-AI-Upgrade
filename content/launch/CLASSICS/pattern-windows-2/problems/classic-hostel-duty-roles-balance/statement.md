The hostel captain wrote a practice roster as a string `roster`, one letter per slot. There are four roles: `B` (batting), `P` (pace bowling), `S` (spin bowling) and `F` (fielding). The length of the roster is a multiple of 4.

The roster is **fair** when each of the four letters appears exactly `length / 4` times.

The captain may pick **one unbroken block** of slots and rewrite every letter in it with any roles he likes. Slots outside the block stay as they are.

**Find the length of the shortest block that can make the roster fair.** If the roster is already fair, the answer is `0`.

Write the function `shortestRewrite(roster)` (in Python and C: `shortest_rewrite`) that returns this length.
