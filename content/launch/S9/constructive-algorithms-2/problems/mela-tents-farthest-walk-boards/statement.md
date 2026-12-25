A mela ground has `n` tents. The organiser will lay paths so that the tents form a **tree**: exactly `n − 1` paths, and every tent can be reached from every other. The **distance** between two tents is the number of paths on the way.

Each tent already has a painted board with a number `e[i]`. It must be true: `e[i]` is the distance from tent `i` to the tent **farthest** from it.

**Lay the paths so that every board is true, or say that no tree can do it.** Any valid tree is accepted.

Write the function `campPaths(n, e)` (in Python and C: `camp_paths`) that returns the list of paths as pairs of tents, or `None` (in other languages: see the starter) when it is impossible.
