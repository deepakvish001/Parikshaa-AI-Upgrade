You get a list of `n` song codes, each from `1` to `1000000`, and some repeat. Songs are played from the first one, in order, without skipping, and playing stops just before the first song that was already played.

**How many songs are played?**

Write the function `longestDistinctPrefix(a)`. It gets the array `a` of song codes and returns the number of songs played. The code that reads the input and prints the answer is already written.

The first song can always be played, so the answer is at least `1`. If no song repeats, the whole list is played and the answer is `n`.

Note: a song can come back after many other songs. In `1 2 1`, the 3rd song repeats the 1st, so the answer is `2`.
