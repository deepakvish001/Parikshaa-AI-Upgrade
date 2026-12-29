Print the guard's register for a binary tree of rooms.

- He starts outside the main room. Behind each room are at most a left and a right room.
- He enters a room, does the full round of the left room behind it, then of the right room, and only then leaves.
- When he **goes in**, he writes the room number.
- When he **comes out**, he writes the same number with a minus sign.

**Return the whole register in order.**

Write the function `guardLog(root)` (in Python and C: `guard_log`) that returns the entries as a list. `root` is the top node; the tree is built for you.
