A recording is a string `show` of `n` lowercase letters, one letter per beat. There are also `m` **jingles**, each a short string.

A *clip* is any non-empty unbroken stretch of the recording. A clip counts if it holds at least `k` full jingles that **do not share any beat**. The same jingle may be counted again if it is played again, and the clip may hold other letters between them.

**Count the clips that count.** Two clips are different if they start or end at different beats, even when they sound the same.

Write the function `countClips(show, k, jingles)` (in Python and C: `count_clips`) that returns the count.
