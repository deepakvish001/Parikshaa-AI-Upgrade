A radio array has `n` dishes. Dish `1` is next to the control room. Every other dish `i` is joined by one cable to dish `parent[i]`, and the cable has a length. So there is exactly one cable path from any dish to dish `1`.

Tonight's list names `k` dishes. A cable must be **powered** if it lies on the path from at least one listed dish to dish `1`.

The night operator will remove **exactly one** dish from the list, so that the total length of powered cable becomes as small as possible. **Find that smallest total and the dish to remove.** If several dishes give the same total, remove the one with the smallest number.

A removed dish is only taken off the list. Its cables still carry the signals of other dishes.

Write the function `bestDrop(n, parent, length, listed)` (in Python and C: `best_drop`) that returns the total and the dish.
