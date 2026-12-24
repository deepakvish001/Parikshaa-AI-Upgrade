An office has rooms joined like a tree. The guard starts outside the main room. Behind each room are at most two more rooms, a left one and a right one. On his night round he enters a room, first does the full round of the left room behind it, then the full round of the right room, and only then leaves the room.

His register gets two entries for every room. When he **goes in**, he writes the room number. When he **comes out** for good, he writes the same number with a minus sign. **Print the whole register in order.**

Write the function `guardLog(root)` (in Python and C: `guard_log`) that returns the entries as a list. `root` is the top node; the tree is already built for you from the input.
