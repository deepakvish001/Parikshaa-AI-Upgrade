Kulkarni kaka is the auditor of a cooperative bank in Kolhapur. At the end of every day, each branch writes down its **net flow** for the day: the money deposited minus the money withdrawn, in paise. Most days the number is small, but on salary days and festival days it can jump to a huge positive or negative value.

Averages are spoiled by such spikes, so kaka looks at **medians**. He picks a window length `k`, and for every window of `k` consecutive days he wants the median net flow of those days. When `k` is even, he takes the **lower** of the two middle values. In other words, the median of a window is its `((k + 1) / 2)`-th smallest value (rounded down), counting equal values separately.

**For each branch, print the median of every window of `k` consecutive days, from the window that starts on day 1 to the one that ends on the last day.** That is `n − k + 1` numbers.

There are `t` branches (test cases). Write the function `windowMedians(a, k)` (in Python and C: `window_medians`) that returns the medians for one branch. A window can be `3 · 10^4` days long, so sorting every window again is too slow. The values go from `−2 · 10^9` to `2 · 10^9`. They fit in a 32-bit `int`, but if your language needs a comparator, compare with `Long.compare`, `Integer.compare` or `<`, never by subtracting: a difference can reach `4 · 10^9`, far past `2147483647`.
