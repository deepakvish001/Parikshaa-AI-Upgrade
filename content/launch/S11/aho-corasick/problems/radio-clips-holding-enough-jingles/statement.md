An FM station in Nagpur has a recording of one morning, written as a string `show` of `n` lowercase letters, one letter per beat. It also has `m` **jingles**, each a short string.

A *clip* is any non-empty unbroken stretch of the recording. The sponsor pays for a clip only if it holds at least `k` full jingles that **do not share any beat**. The same jingle may be counted again if it is played again, and the clip may hold other sounds between them.

**Count the clips the sponsor pays for.** Two clips are different if they start or end at different beats, even when they sound the same.

Write the function `countClips(show, k, jingles)` (in Python and C: `count_clips`) that returns the count.
