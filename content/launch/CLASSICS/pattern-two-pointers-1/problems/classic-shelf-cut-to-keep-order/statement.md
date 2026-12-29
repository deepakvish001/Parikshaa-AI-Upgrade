Remove one shortest block of neighbouring numbers so that what is left is in non-decreasing order. A shelf holds `n` books, and the number on the `i`-th book from the left is `a[i]`. **Non-decreasing** means each number is at least as large as the one before it.

You may pull out **one block of books that stand next to each other**, only once. The books on both sides are then pushed together. The block may be empty.

**Find the smallest number of books in the block to pull out.** You cannot pull from two different places, and you cannot change the order.

Write the function `shortestCut(a)` (in Python and C: `shortest_cut`) that returns this number.
