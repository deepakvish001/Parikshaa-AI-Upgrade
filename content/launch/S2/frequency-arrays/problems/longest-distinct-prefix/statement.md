At a sangeet night in Jaipur, the DJ has a list of `n` songs. Each song has a code from `1` to `1000000`. The list was made in a hurry, so some songs are in it more than once.

Meera's grandmother has one rule: **no song may be played twice tonight.** The DJ plays the list from the very first song, in order, and stops just before the first song that was already played. He cannot skip a song.

**How many songs does the DJ play?**

Write the function `longestDistinctPrefix(a)`. It gets the array `a` of song codes and returns the number of songs played. The code that reads the input and prints the answer is already written.

The first song can always be played, so the answer is at least `1`. If no song repeats, the whole list is played and the answer is `n`.

Note: a song can come back after many other songs. In `1 2 1`, the 3rd song repeats the 1st, so the answer is `2`.
