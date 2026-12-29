A night-watch roster is a linked list of guards. Each week **the last guard moves to the top**, and everybody else moves one place down. **For each roster, print the badge numbers from the top after `k` weeks.** `k` can be as large as `10^18`.

Guards are numbered `1` to `n` as labels, and each has a badge number. `h` is the guard at the top, and `next[i]` is the guard right after `i`, or `0` if `i` is the last.

Write a function `rotateRight(nxt, head, k)` (in Python and C: `rotate_right`) that makes the new roster **only by changing the `next` links**, with `O(1)` extra memory, in `O(n)` time for any `k`, and returns the new top guard. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** Doing the move `k` times is far too slow with `10^18`. Think about what happens after exactly `n` weeks.
