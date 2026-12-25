The archive of a radio station stores one day's broadcast as a string `s`, one letter for each second. A **clip** is a run of consecutive seconds. A clip is **telling** if its string of letters appears in only one place in the whole broadcast (two places that overlap still count as two).

A listener remembers only that something happened at second `i`. The archivist wants a telling clip that contains second `i` and is as short as possible.

**For every second `i` from 1 to n, find the length of the shortest telling clip that contains it.**

Write the function `shortestClips(s)` (in Python and C: `shortest_clips`) that gives these `n` lengths.
