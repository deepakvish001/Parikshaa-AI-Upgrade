The old hostel is a round building. Its corridor is a circle `L` steps long. The points on it are numbered `0, 1, ..., L-1` in order, and point `L-1` is next to point `0`.

`n` students live on this corridor. Student `i` has a door at point `a_i`. Two doors may be at the same point. The **walk** between two students is the number of steps on the **shorter** way round, so it is `0` if their doors are at the same point.

The warden writes down the walk of **every pair** of students, `n·(n-1)/2` numbers in all, and sorts them from smallest to largest. Equal numbers stay in the list as many times as they occur.

**Find the `k`-th number in the sorted list.** The first number is number `1`.

Write the function `kthWalk(n, L, k, a)` (in Python and C: `kth_walk`) that returns it.
