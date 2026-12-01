Class 9-B has `n` students with roll numbers `1` to `n`. For the sports-day count, every student drops a slip with their roll number into a box. When monitor Tanvi opens the box, she finds `n + 1` slips. Someone has been playing a prank: **exactly one roll number** is written on two or more slips. Because of that, some other roll numbers may be missing, but no other number appears twice.

The slips are stapled in a row, so Tanvi reads them as `a[1], a[2], …, a[n + 1]`. She may not unstaple or re-order them, and she has only a pencil and the corner of her notebook: room for a few numbers, not a list of `n` ticks.

**For each box, print the roll number that appears more than once.**

Write the function `findRepeat(a, n)` (in Python and C: `find_repeat`) that returns it.

Here is the idea this chapter gives you. Read slip `i` as an **arrow** from slip `i` to slip `a[i]`. Every slip then points to another slip, just like `nxt` in a linked list, and following the arrows from a slip gives a chain that must end in a loop. Two different slips that hold the same roll number point to the **same** slip. Use that.

Rules to keep in mind:

- Do not change the array, and use only `O(1)` extra memory. Our judge cannot check these two rules, so they are on your honour; the editorial shows why they matter.
- Every slip holds a number from `1` to `n`, so no slip points to slip `n + 1`.
- The repeated number can appear many times, not only twice.
