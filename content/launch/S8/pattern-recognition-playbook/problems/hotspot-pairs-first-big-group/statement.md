A hostel has `n` phones, numbered `1` to `n`. They are linked in pairs, one pair after another. A link between `u` and `v` lets them share files. Two phones are in the same **group** if files can travel between them through links, directly or through other phones.

The hostel wants to play a game that needs `k` phones in one group. **Find the number of the first link after which some group has at least `k` phones.** Links are numbered from `1` in the given order. If this never happens, the answer is `-1`.

A link may join two phones that are already in one group, and the same pair may appear again.

Write the function `firstBig(n, k, links)` (in Python and C: `first_big`) that returns this number.
