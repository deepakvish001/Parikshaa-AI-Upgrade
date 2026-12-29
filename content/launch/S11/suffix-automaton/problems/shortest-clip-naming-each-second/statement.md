A broadcast is a string `s`, one letter for each second. A **clip** is a run of consecutive seconds, and it is **telling** if its string appears in only one place in the whole broadcast (two places that overlap still count as two).

**For every second `i` from 1 to n, find the length of the shortest telling clip that contains it.**

Write the function `shortestClips(s)` (in Python and C: `shortest_clips`) that gives these `n` lengths.
