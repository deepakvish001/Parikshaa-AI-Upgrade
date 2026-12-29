**Find the number of the first link after which some group has at least `k` phones.** If this never happens, the answer is `-1`.

- There are `n` phones, numbered `1` to `n`. They are linked in pairs, one link after another.
- Links are numbered from `1` in the given order.
- Two phones are in the same **group** if files can travel between them through links, directly or through other phones. A link between `u` and `v` lets them share files.
- A link may join two phones that are already in one group, and the same pair may appear again.

Write the function `firstBig(n, k, links)` (in Python and C: `first_big`) that returns this number.
