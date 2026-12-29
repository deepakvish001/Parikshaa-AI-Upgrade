A song has `n` notes, each a number from `1` to `50`; smudged places are written as `0`. A tune of `m` notes uses the same form and may also have smudged places.

A tune can be sung higher or lower: the **same** whole number `d` (positive, negative or zero) is added to every note.

The tune **fits** at start `s` if there is one number `d` with `song[s+j] = tune[j] + d` for every place `j` where both notes are readable (not `0`). A smudged note agrees with anything.

**Find every start `s` (from 1) at which the tune fits.**

Write the function `tuneStarts(song, tune)` (in Python and C: `tune_starts`) that returns these starts in increasing order.
