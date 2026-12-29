`n` dishes form a tree rooted at dish `1`, next to the control room. Every other dish `i` is joined by a cable of some length to dish `parent[i]`.

Tonight's list names `k` dishes. A cable must be **powered** if it lies on the path from at least one listed dish to dish `1`.

Remove **exactly one** dish from the list so that the total length of powered cable is as small as possible. A removed dish is only taken off the list; its cables still carry other dishes' signals.

**Find that smallest total and the dish to remove.** If several dishes give the same total, remove the one with the smallest number.

Write the function `bestDrop(n, parent, length, listed)` (in Python and C: `best_drop`) that returns the total and the dish.
