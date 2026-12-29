Find the largest total length of matching stretches picked from two strings.

- Two diaries are strings `a` and `b` of small letters.
- A **stretch** is at least `k` letters **next to each other** in the first that exactly equal letters next to each other in the second.
- Pick several stretches. In **both** strings they must come in the same order and must not overlap.
- Gaps between stretches are allowed.

**Return the largest total length. If no stretch can be picked, the answer is `0`.**

Write the function `longestShared(k, a, b)` (in Python and C: `longest_shared`) that returns this total.
