There are `n` islands and `m` possible links between them. A link with `w = 0` already has a bridge. A link with `w = 1` has none yet, but one can be built there. Every bridge can be walked both ways.

Three friends live on islands `x`, `y` and `z`. **Find the fewest new bridges to build so that all three can walk to each other.** One new bridge counts once, however many friends use it. Two or all three friends may live on the same island. If it cannot be done even with every bridge built, the answer is `-1`.

Write the function `fewestBridges(n, links, x, y, z)` (in Python and C: `fewest_bridges`) that returns this number.
