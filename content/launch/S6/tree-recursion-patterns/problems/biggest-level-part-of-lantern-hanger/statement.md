Find the number of lanterns in the largest part of a binary tree of lanterns that hangs level.

- Every lantern carries at most a left and a right lantern below it, and has a colour number.
- The **drop** of a side is the number of lanterns on the longest way down through that side. An empty side has drop `0`.
- A **part** is one lantern with everything hanging below it.
- A part **hangs level** if at every lantern inside it, the drops of the two sides differ by at most `1`.

**Return the number of lanterns in the largest level part.**

Write the function `largestLevelPart(root)` (in Python and C: `largest_level_part`) that returns this number. `root` is the first lantern; the tree is already built for you from the input.
