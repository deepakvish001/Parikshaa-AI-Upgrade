For a family wedding, lanterns are tied into one big hanger. The first lantern hangs from the roof. Every lantern can carry at most two lanterns below it, a left one and a right one. Every lantern has a colour number.

The **drop** of a side of a lantern is the number of lanterns on the longest way down through that side; an empty side has drop `0`. A **part** is one lantern together with everything hanging below it. A part **hangs level** if at every lantern inside it, the drops of the two sides differ by at most `1`.

**Find the number of lanterns in the largest part that hangs level.**

Write the function `largestLevelPart(root)` (in Python and C: `largest_level_part`) that returns this number. `root` is the first lantern; the tree is already built for you from the input.
