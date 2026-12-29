For every house of a binary tree, find the house that comes right after it in preorder.

- You start at house `1`. From a house, one lane may go to a **left** house and one to a **right** house.
- The order is: a house first, then **all** houses on its left side, then all houses on its right side.

**For every house, give the house that comes right after it.** For the last house the answer is `0`.

Write the function `nextHouses(n, left, right)` (in Python and C: `next_houses`). `left[h]` and `right[h]` are the houses next to house `h`, or `0` if there is none.
