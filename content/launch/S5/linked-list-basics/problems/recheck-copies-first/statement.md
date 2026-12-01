After the unit test, Iyer ma'am keeps the answer copies of her class in one pile, held together by a tag. Each copy only knows which copy lies **right under** it. Copies are numbered `1` to `n` as labels; the pile can hold them in any label order.

`h` is the copy on top. For every copy `i`, `next[i]` is the copy right under `i`, or `0` if `i` is the last. Copy `i` has `marks[i]` marks out of 100.

Before the parent-teacher meeting she wants to recheck every copy with marks **below `x`**. She moves those copies to the top of the pile, keeping their old order, and leaves all the other copies under them, also in their old order.

**For each pile, print the copy numbers in the new order, from the top.**

Write a function `partitionCopies(marks, nxt, head, x)` (in Python and C: `partition_copies`) that makes the new pile **only by changing the `next` links**, with `O(1)` extra memory (a few variables, or a couple of spare array slots), and returns the copy on top of the new pile. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** A copy with exactly `x` marks is **not** below `x`. And the copy on top can change: if the old top copy is not below `x` but some copy under it is, a different copy ends up on top.
