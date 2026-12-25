A library shelf holds `n` books in a row. The number written on the `i`-th book from the left is `a[i]`. The librarian wants the numbers left on the shelf to be in **non-decreasing** order from left to right (each number is at least as large as the one before it).

She may pull out **one block of books that stand next to each other**, only once. The books on both sides of the block are then pushed together. The block may be empty.

**Find the smallest number of books in the block she must pull out.** She cannot pull out books from two different places, and she cannot change the order.

Write the function `shortestCut(a)` (in Python and C: `shortest_cut`) that returns this number.
