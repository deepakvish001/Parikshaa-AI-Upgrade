The DJ for the college fest has a long practice list of songs, written as a string `s` of small letters: one letter is one song, and the same letter is the same song.

For the night he makes a shorter list: he **crosses out** some songs (maybe none) and keeps the rest **in the same order**. At least one song must stay. The crowd gets bored easily, so in his new list **the same song may never come more than `k` times in a row**. Only the new list matters here: two songs that were far apart in `s` can become neighbours.

**Count how many different lists he can make, modulo `1000000007`.**

Two lists are different if they differ as strings. Crossing out different songs and getting the same string counts **once**.

Write the function `countSets(s, k)` (in Python and C: `count_sets`) that returns this count.
