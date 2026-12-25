Lata is writing down a long folk song as a string `s`, one lowercase letter for each note.

A **phrase** is a non-empty block of neighbouring notes. She calls a phrase a **refrain** if the song has two copies of it such that the second copy starts only after the first one has ended **and** at least `g` more notes have been sung in between. So if a copy of length `L` starts at place `p`, the other must start at place `p + L + g` or later.

Phrases with the same notes are the same phrase.

**Count the different refrains in the song.**

Write the function `countReturning(s, g)` (in Python and C: `count_returning`) that returns this count.
