There are `m` radio stations along a highway, numbered `1` to `m` in road order. Station `i` played the string `logs[i]`, one lowercase letter for each beat.

A **phrase** is a non-empty block of neighbouring letters. Look at the set of stations whose log contains a phrase. The phrase **travels** if that set has **at least two** stations and has **no gap**: it is exactly the stations `a, a+1, ..., b`. A traveller never loses such a phrase between station `a` and station `b`.

**Count the different phrases that travel.** A phrase counts once, however often it was played.

Write the function `countPhrases(logs)` (in Python and C: `count_phrases`).
