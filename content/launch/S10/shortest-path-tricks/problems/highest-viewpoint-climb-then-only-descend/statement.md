Kabir walks from village `1` to village `n`. The walk must first only **go up or stay level**, and after that only **go down or stay level**. The turning point is its **summit**, which may be village 1 or village n.

**Find the greatest height the summit can have, and the shortest total length of a walk that reaches that height.** If no allowed walk of length at most `T` exists, the answer is `-1`.

- Village `i` is at height `h_i`.
- Each path joins two villages, can be walked both ways and has a length.
- The walk can be at most `T` metres in total.
- A village or a path may be passed twice.

Write the function `bestView(n, height, paths, limit)` (in Python and C: `best_view`) that returns the height and the length, or `-1` for both.
