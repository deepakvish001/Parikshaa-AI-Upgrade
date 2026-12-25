Meena's phone has `n` photos, in the order she took them. Photo `i` needs `s[i]` minutes to upload. The phone uploads them over at most `k` nights. Each night takes the next few photos in order, at least one, and no photo is split.

The app checks every night's **biggest** photo by uploading it a second time. So one night takes the sum of its photos plus the largest `s[i]` among them.

**Choose the nights so that the longest night is as short as possible, and find the length of that longest night.**

Write the function `longestNight(s, k)` (in Python and C: `longest_night`).
