Find the junctions from which every possible drive must end. There are `n` junctions, numbered `1` to `n`, and `m` **one-way** tracks. A track `u v` goes from junction `u` to junction `v`, never back.

A driver starts at some junction and keeps driving. At each junction they may take any track that leaves it. They stop only at a junction with no leaving track.

A starting junction is **safe** if, whatever tracks are picked, the driver must stop after some time. If there is even one way to keep driving for ever, it is not safe.

**Find all safe junctions, in increasing order.**

Write the function `safeJunctions(n, tracks)` (in Python and C: `safe_junctions`) that returns them.
