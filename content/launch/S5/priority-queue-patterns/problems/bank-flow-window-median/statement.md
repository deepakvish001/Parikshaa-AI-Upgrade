You are given the daily net flow of a bank branch (deposits minus withdrawals, in paise). **For each branch, print the median of every window of `k` consecutive days**, from the window starting on day 1 to the one ending on the last day: `n − k + 1` numbers.

The median of a window is its `((k + 1) / 2)`-th smallest value, rounded down (the **lower** middle for even `k`), counting equal values separately.

There are `t` branches. Write the function `windowMedians(a, k)` (in Python and C: `window_medians`) for one branch. A window can be `3 · 10^4` long, so sorting each again is too slow. Values go from `−2 · 10^9` to `2 · 10^9`: they fit in a 32-bit `int`, but in a comparator use `Long.compare`, `Integer.compare` or `<`, never subtraction: a difference can reach `4 · 10^9`, far past `2147483647`.
