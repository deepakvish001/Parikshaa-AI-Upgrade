A hostel has `n` rooms in one corridor. The student in room `i` washes clothes every `p[i]` days. All of them washed today (day `0`).

A block of neighbouring rooms **meets again** on the first later day on which every one of them washes. That day is the **LCM** (least common multiple) of their periods: the smallest positive number that every period divides.

The warden allows at most `L` days of waiting. **Find the length of the longest block of neighbouring rooms whose meeting day is at most `L`.** If even a single room cannot do it, the answer is `0`.

Write the function `longestBlock(p, limit)` (in Python and C: `longest_block`) that returns this length.
