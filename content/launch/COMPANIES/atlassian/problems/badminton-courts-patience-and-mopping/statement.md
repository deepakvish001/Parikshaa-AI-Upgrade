A badminton hall has `k` courts, numbered `1` to `k`. All are clean and free at minute `0`. `n` groups come in, given in the order they reach the desk. Group `i` arrives at minute `a`, wants to play for `d` minutes, and is ready to wait at most `p` minutes.

After a group leaves a court, the court is mopped for `c` minutes. A court is **ready** at minute `0`, and after a game that ends at minute `e` it is ready again at minute `e + c`.

The desk serves the groups one by one, in the given order:

- If some courts are ready at minute `a` (ready exactly at `a` counts), the group takes the one with the **smallest number** and starts at once.
- Otherwise the desk picks the court that will be ready the earliest (on a tie, the smallest number). If the group has to wait at most `p` minutes for it, the court is booked for them and their game starts when it is ready.
- Otherwise the group goes home. No court changes.

**Find, for every group, the number of the court it plays on, or `0` if it goes home.**

Write the function `assignCourts(n, k, c, a, d, p)` (in Python and C: `assign_courts`) that returns the `n` numbers.
