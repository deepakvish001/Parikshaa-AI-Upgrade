There are `m` stations numbered `1` to `m`, and station `i` has the string `logs[i]`. A **phrase** is a non-empty block of neighbouring letters. **Count the different phrases that travel.**

A phrase **travels** if the set of stations whose log contains it has **at least two** stations and has **no gap**: it is exactly the stations `a, a+1, ..., b`. A phrase counts once, however often it appears.

Write the function `countPhrases(logs)` (in Python and C: `count_phrases`).
