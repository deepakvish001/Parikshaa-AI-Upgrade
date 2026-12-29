**Find the `k`-th number in the sorted list.** The first number is number `1`. Write the function `kthWalk(n, L, k, a)` (in Python and C: `kth_walk`) that returns it.

A corridor is a circle `L` steps long with points `0, 1, ..., L-1` in order, and point `L-1` is next to point `0`. `n` students live on it; student `i` has a door at point `a_i`, and two doors may share a point. The **walk** between two students is the number of steps the **shorter** way round, `0` for the same point.

Write the walk of **every pair**, `n·(n-1)/2` numbers, and sort from smallest to largest, keeping repeats.
