In the mess of Kaveri hostel, Raju bhaiya keeps the clean steel tumblers on a wooden shelf. Every morning he starts with an **empty shelf of `c` slots**. Then `n` tumblers come back from the washing area, **one at a time**.

When a tumbler comes:

- if the shelf has a free slot, Raju bhaiya puts the tumbler in it;
- if the shelf is **full**, he first brings a **new empty shelf with `k` more slots** than the old one. He **moves** every tumbler from the old shelf to the new shelf, one by one. Each tumbler moved is **1 move**. Then he puts the new tumbler on the new shelf.

A shelf that is full only at the end of the day is not changed: a change happens only when one more tumbler arrives.

For example, with `n = 5`, `c = 2` and `k = 1`: tumblers 1 and 2 fill the shelf of 2. Tumbler 3 finds it full, so 2 tumblers move to a shelf of 3. Tumbler 4 finds that full: 3 moves to a shelf of 4. Tumbler 5: 4 moves to a shelf of 5. In all `2 + 3 + 4 = 9` moves.

You get `t` days. **For each day, print the total number of moves.** If all `n` tumblers fit on the first shelf, the answer is `0`.

Write a function `totalMoves(n, c, k)` (in Python and C: `total_moves`) that returns the moves of one day.

The numbers are big: `n` can be `10^9` and the answer can pass `10^17`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). A loop over every shelf change is too slow; find the total with a formula.
