Diwali week at Sharma ji's mithai shop is a rush. Every order for a box of sweets is written on its own slip, and each slip has a small note: which order was written **right after** it. Orders are numbered `1` to `n`, but the numbers are only labels: the slips can be in any order in the drawer.

`h` is the first order of the day. For every order `i`, `next[i]` is the order written right after `i`, or `0` if `i` is the last.

A customer phones to cancel. She does not know her order number; she only says "mine was the `k`-th last order you wrote". So the shop must remove the **`k`-th order from the end**: `k = 1` is the last order, `k = n` is the first order. The order in front of it must now point to the order after it.

**For each book of orders, print the amounts of the orders that are left, from the first to the last. If no order is left, print `empty`.**

Write a function `removeKthFromEnd(nxt, head, k)` that removes that order **only by changing `next` links** and returns the first order afterwards (`0` if none). Walk the book **once**, without counting it first, and use `O(1)` extra memory. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** `k` is always between 1 and `n`. When `k = n`, the first order itself is cancelled, and the book now starts at the second order.
