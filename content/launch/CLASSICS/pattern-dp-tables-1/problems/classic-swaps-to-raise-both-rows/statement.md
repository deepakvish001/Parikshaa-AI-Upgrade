Make two rows of numbers strictly increasing with as few swaps as possible. `n` students stand in the front row and `n` right behind them in the back row. Every student holds a number card.

The numbers in **each row must get strictly bigger from left to right**. There is only one kind of move: pick a place `i` and let the two students at that place, one in front and one behind, swap rows. Nobody can move left or right.

**Find the smallest number of moves that makes both rows strictly increasing.** If it cannot be done, the answer is `-1`.

Write the function `minSwaps(n, front, back)` (in Python and C: `min_swaps`).
