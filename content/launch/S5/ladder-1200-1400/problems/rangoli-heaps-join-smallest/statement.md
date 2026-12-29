`n` heaps of powder stand in a row, and heap `i` weighs `w[i]` grams. Join them in **rounds** until one heap is left:

- take the two **neighbouring** heaps whose total weight is the **smallest**, and make them one heap in the same place;
- on a tie, take the **leftmost** such pair;
- the **cost** of a round is the weight of the new heap.

**Print the total cost of all the rounds** (`0` if there is only one heap at the start).

For example, with heaps `3 1 4 1 5`: `3 1` (total 4) gives `4 4 1 5`, then `4 1` (total 5) gives `4 5 5`, then `4 5` (total 9) gives `9 5`, and finally `14`. The total cost is `4 + 5 + 9 + 14 = 32`.

Write a function `joinCost(w)` (in Python and C: `join_cost`). There can be 100000 heaps, so scanning the whole row in every round is too slow. A heap can weigh about `10^11` grams and the total cost can reach about `10^16`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
