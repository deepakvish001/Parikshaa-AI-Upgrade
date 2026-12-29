**Split `n` photos into at most `k` nights so that the longest night is as short as possible, and find the length of that longest night.**

- Photo `i` needs `s[i]` minutes to upload.
- Each night takes the next few photos in their given order, at least one. No photo is split.
- The **biggest** photo of each night is uploaded a second time as a check. So one night takes the sum of its photos plus the largest `s[i]` among them.

Write the function `longestNight(s, k)` (in Python and C: `longest_night`).
