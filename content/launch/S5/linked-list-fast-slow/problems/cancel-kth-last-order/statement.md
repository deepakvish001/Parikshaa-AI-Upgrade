A shop's order slips form a linked list. **For each book, remove the `k`-th order from the end and print the amounts of the orders left, first to last, or `empty` if none is left.** `k = 1` is the last order and `k = n` the first.

Orders are numbered `1` to `n` as labels. `h` is the first order, and `next[i]` is the order written right after `i`, or `0` if `i` is the last.

Write a function `removeKthFromEnd(nxt, head, k)` that removes that order **only by changing `next` links** and returns the first order afterwards (`0` if none). Walk the list **once**, without counting it first, with `O(1)` extra memory. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** `k` is always between 1 and `n`. When `k = n`, the first order is cancelled and the list starts at the second.
