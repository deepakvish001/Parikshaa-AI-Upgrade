**Find the fewest new bridges to build so that islands `x`, `y` and `z` can all walk to each other.** If it cannot be done even with every bridge built, the answer is `-1`.

- There are `n` islands and `m` possible links between them.
- A link with `w = 0` already has a bridge. A link with `w = 1` has none, but one can be built there.
- Every bridge can be walked both ways.
- One new bridge counts once, however many friends use it. The three islands, where three friends live, need not be different.

Write `fewestBridges(n, links, x, y, z)` (in Python and C: `fewest_bridges`) that returns this number.
