Count the other orders of inserting the same numbers that build the same binary search tree. Each clip has a different scene number from `1` to `n`. The first clip takes the top slot. Every later clip starts at the top and compares: a smaller number goes to the left, a larger number goes to the right. It moves on until it finds an empty slot and stays there.

You get `order`, the scene numbers in the order they were inserted.

**Count the other orders of the same `n` clips that give exactly the same tree:** every clip ends in the same slot. Do not count `order` itself. The count can be huge, so return it modulo `1000000007` (a prime).

Write the function `otherOrders(n, order)` (in Python and C: `other_orders`).
