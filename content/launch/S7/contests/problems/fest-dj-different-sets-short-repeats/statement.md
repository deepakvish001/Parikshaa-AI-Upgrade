Count the different lists you can make by crossing out songs, where no song comes more than `k` times in a row.

- The practice list is a string `s` of small letters. One letter is one song.
- Cross out some songs (maybe none) and keep the rest **in the same order**. At least one must stay.
- In the new list **the same song may never come more than `k` times in a row**. Songs far apart in `s` can become neighbours.
- Lists are different if they differ as strings. The same string from different crossings counts **once**.

**Return the number of different lists, modulo `1000000007`.**

Write the function `countSets(s, k)` (in Python and C: `count_sets`) that returns this count.
