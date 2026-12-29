**Lay paths so that the `n` tents form a tree and every board is true, or say that no tree can do it.** Any valid tree is accepted.

- A **tree** has exactly `n − 1` paths, and every tent can be reached from every other.
- The **distance** between two tents is the number of paths on the way.
- Tent `i` has a number `e[i]`. It must equal the distance from tent `i` to the tent **farthest** from it.

Write the function `campPaths(n, e)` (in Python and C: `camp_paths`) that returns the list of paths as pairs of tents, or `None` (in other languages: see the starter) when it is impossible.
