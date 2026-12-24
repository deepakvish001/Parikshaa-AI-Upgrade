Two friends walked the same mountain on different days. Each kept a diary as a string of small letters, one letter for every kilometre, showing the ground (`r` rock, `s` snow and so on).

They want to prove where their routes agree. A **stretch** is at least `k` letters that sit **next to each other** in the first diary and are exactly equal to letters next to each other in the second. They pick several stretches. In **both** diaries the stretches must come in the same order and must not overlap. Gaps between stretches are allowed.

**Find the largest total length of the picked stretches.** If no stretch can be picked, the answer is `0`.

Write the function `longestShared(k, a, b)` (in Python and C: `longest_shared`) that returns this total.
