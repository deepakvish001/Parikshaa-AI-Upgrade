It is sports day at Vidya Niketan, and house captain Harpreet is lining up her house for the march past. The students already stand in `t` lines. In each line she may only do one kind of move: **swap two students who stand next to each other**.

The march has two drills, and for every line Harpreet wants to know the cost of both:

- **shortest first**: from the front, the heights never go down;
- **tallest first**: from the front, the heights never go up.

Two students of the **same height are never swapped**: their order is fine for both drills.

**For each line, print the fewest neighbour swaps for shortest first, and the fewest neighbour swaps for tallest first.**

A swap of two neighbours that are in the wrong order fixes exactly one pair of students that is out of order, and nothing else. So the fewest swaps for shortest first is the number of pairs `i < j` with `h[i] > h[j]`, the **inversion count**. A line can have up to `10^5` students, so checking all pairs, or acting out the swaps one by one, is far too slow.

Write a recursive function `countInversions(a, tmp, lo, hi)` (in Python and C: `count_inversions`) that sorts `a[lo..hi]` with merge sort and returns its inversion count, and use it for **both** drills. The answers can be bigger than `2^31 - 1`: use 64-bit integers.
