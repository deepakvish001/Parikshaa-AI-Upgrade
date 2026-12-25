The goods yard at Itarsi has `n` junctions, numbered `1` to `n`, and `m` **one-way** tracks. A track `u v` lets an engine go from junction `u` to junction `v`, never back.

A driver starts at some junction and keeps driving. At each junction he may take any track that leaves it. He stops only when he reaches a junction with no leaving track.

A starting junction is **safe** if, whatever tracks the driver picks, he must stop after some time. If there is even one way to keep driving for ever, the junction is not safe.

**Find all safe junctions, in increasing order.**

Write the function `safeJunctions(n, tracks)` (in Python and C: `safe_junctions`) that returns them.
