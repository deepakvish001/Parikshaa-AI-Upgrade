Kabir walks from village `1` to village `n` through hill villages. Village `i` is at height `h_i`. Each path joins two villages, can be walked both ways and has a length.

His knees set a rule. The whole walk must first only **go up or stay level**, and after that only **go down or stay level**. So there is one turning point, the **summit** of the walk. It may be village 1 or village n. He can walk at most `T` metres in total, and he may pass a village or a path twice.

**Find the greatest height the summit can have, and the shortest total length of a walk that reaches that height.** If no allowed walk of length at most `T` exists, the answer is `-1`.

Write the function `bestView(n, height, paths, limit)` (in Python and C: `best_view`) that returns the height and the length, or `-1` for both.
