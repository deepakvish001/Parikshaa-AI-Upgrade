A pile of answer copies is a linked list. Copy `i` has `marks[i]` marks out of 100. **For each pile, move every copy with marks below `x` to the top, keeping their old order, and print the copy numbers in the new order.** The other copies stay under them, also in their old order.

Copies are numbered `1` to `n` as labels. `h` is the copy on top, and `next[i]` is the copy right under `i`, or `0` if `i` is the last.

Write a function `partitionCopies(marks, nxt, head, x)` (in Python and C: `partition_copies`) that makes the new pile **only by changing the `next` links**, with `O(1)` extra memory (a few variables, or a couple of spare array slots), and returns the new top copy. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** A copy with exactly `x` marks is **not** below `x`. The top copy can change.
