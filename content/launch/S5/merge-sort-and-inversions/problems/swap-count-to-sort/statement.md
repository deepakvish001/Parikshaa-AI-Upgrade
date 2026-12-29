You are given `t` lines of students' heights. In a line you may only **swap two students standing next to each other**. Find the cost of two drills:

- **shortest first**: from the front, heights never go down;
- **tallest first**: from the front, heights never go up.

Students of the **same height are never swapped**. **For each line, print the fewest neighbour swaps for shortest first, and for tallest first.**

One swap of a wrong-order neighbour pair fixes exactly one out-of-order pair. So for shortest first the answer is the number of pairs `i < j` with `h[i] > h[j]`, the **inversion count**. A line can have `10^5` students, so checking all pairs, or doing the swaps one by one, is far too slow.

Write a recursive function `countInversions(a, tmp, lo, hi)` (in Python and C: `count_inversions`) that sorts `a[lo..hi]` with merge sort and returns its inversion count, and use it for **both** drills. Answers can exceed `2^31 - 1`: use 64-bit integers.
