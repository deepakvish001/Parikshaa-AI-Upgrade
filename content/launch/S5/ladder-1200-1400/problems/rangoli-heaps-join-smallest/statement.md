For the Republic Day rangoli at the school in Indore, the colour powder is kept in `n` small heaps in a row along the corridor wall. Heap `i` weighs `w[i]` grams. Before the drawing starts, the art teacher wants a single heap, and the helper, Sonu, joins them in **rounds**:

- in each round he picks the two **neighbouring** heaps whose total weight is the **smallest**, and pours them together into one heap, in the same place in the row;
- if several neighbouring pairs have the same smallest total, he picks the **leftmost** such pair;
- carrying is tiring, so the **cost** of a round is the weight of the new heap.

He stops when only one heap is left.

**Print the total cost of all the rounds.** If there is only one heap at the start, the cost is `0`.

For example, with heaps `3 1 4 1 5`: the pair `3 1` (total 4) is the lightest, so the row becomes `4 4 1 5`. Then `4 1` (total 5) gives `4 5 5`, then `4 5` (total 9) gives `9 5`, and finally `9 5` gives `14`. The total cost is `4 + 5 + 9 + 14 = 32`.

Write a function `joinCost(w)` (in Python and C: `join_cost`). There can be 100000 heaps, so scanning the whole row in every round is too slow. A heap can weigh about `10^11` grams and the total cost can reach about `10^16`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
