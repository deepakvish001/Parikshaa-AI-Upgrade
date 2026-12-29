A song is a string `s` of lowercase letters, one for each note. A **phrase** is a non-empty block of neighbouring notes. **Count the different refrains in the song.**

A phrase is a **refrain** if the song has two copies of it where the second starts only after the first has ended **and** at least `g` more notes lie in between. So if a copy of length `L` starts at place `p`, the other must start at place `p + L + g` or later.

Phrases with the same notes are the same phrase.

Write the function `countReturning(s, g)` (in Python and C: `count_returning`) that returns this count.
