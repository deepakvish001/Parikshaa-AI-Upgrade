In Sultanpur the lanes branch like a tree. You start at house `1`. From a house, one lane may go to a **left** house and one to a **right** house.

The barber takes the wedding cards in this order: a house first, then **all** houses on its left side, then all houses on its right side. He wants one straight list, so that each house can tell him the next one.

**For every house, find the house that gets a card right after it.** For the last house the answer is `0`.

Write the function `nextHouses(n, left, right)` (in Python and C: `next_houses`). `left[h]` and `right[h]` are the houses next to house `h`, or `0` if there is none.
