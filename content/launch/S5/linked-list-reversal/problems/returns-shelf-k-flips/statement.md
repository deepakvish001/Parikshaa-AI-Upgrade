The library of Gyan Deep School has a long **returns shelf**. Books that come back are kept there in one row, and each book carries its number from `1` to `n`. `h` is the first book on the shelf, and for every book `i`, `next[i]` is the book just after book `i`, or `0` if book `i` is the last.

Every evening Mrs Joseph, the librarian, tidies the shelf in a fixed way. Starting from the first book, she lifts the books in **piles of `k`**: she takes them one by one and puts each one on top of the pile. Then she puts the pile back in the same place on the shelf, from the top down. So **every full pile of `k` books comes back in the opposite order**. If the last pile has **fewer than `k` books, she leaves those books as they are**. The piles keep their places on the shelf.

For example, if the shelf is `4 7 1 3 6 2 5` and `k = 3`, the piles are `4 7 1`, `3 6 2` and `5`. The new shelf is `1 7 4 2 6 3 5`.

You get several shelves. **For each one, print the book numbers in the new order, from the first book to the last.**

Write a function `reverseInGroups(nxt, head, k)` (in Python and C: `reverse_in_groups`) that changes the links so the shelf is in the new order, and returns the new first book. Do not build a new list: change the links. You may build real nodes with pointers or references, or use the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** Before you turn a pile, make sure it has `k` books. A last pile that is short must not move at all.
