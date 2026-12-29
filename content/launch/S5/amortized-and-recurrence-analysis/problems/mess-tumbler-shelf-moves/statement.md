Count how many items are moved while a shelf that grows by `k` slots receives `n` items.

Each day starts with an **empty shelf of `c` slots**, and `n` tumblers arrive **one at a time**.

- If there is a free slot, put the tumbler in it.
- If the shelf is **full**, first bring a **new shelf with `k` more slots** and **move** every tumbler to it, one by one. Each is **1 move**. Then place the new tumbler.

A full shelf changes only when one more tumbler arrives.

For example, `n = 5`, `c = 2`, `k = 1`: tumblers 1 and 2 fill the shelf. Tumbler 3 moves 2 to a shelf of 3, tumbler 4 moves 3 to a shelf of 4, tumbler 5 moves 4 to a shelf of 5: `2 + 3 + 4 = 9` moves.

You get `t` days. **For each day, print the total number of moves.** If all `n` fit on the first shelf, the answer is `0`.

Write a function `totalMoves(n, c, k)` (in Python and C: `total_moves`) that returns the moves of one day.

`n` can be `10^9` and the answer can pass `10^17`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). A loop over every shelf change is too slow; use a formula.
