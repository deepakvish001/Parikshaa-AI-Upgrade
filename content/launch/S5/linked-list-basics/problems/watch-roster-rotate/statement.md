Shanti Nagar housing society has a night-watch roster: a list of guards, one after another. Each entry only knows which guard is listed **right after** it. Guards are numbered `1` to `n` as labels, and each guard has a badge number.

`h` is the guard at the top of the roster. For every guard `i`, `next[i]` is the guard listed right after `i`, or `0` if `i` is the last.

So that nobody is always stuck with the same nights, the society secretary, Mr. Bhatt, changes the roster every week in one fixed way: **the last guard on the roster moves to the top**, and everybody else moves one place down.

The roster is now `k` weeks old, and `k` can be as large as `10^18`. **For each roster, print the badge numbers from the top after `k` weeks.**

Write a function `rotateRight(nxt, head, k)` (in Python and C: `rotate_right`) that makes the new roster **only by changing the `next` links**, with `O(1)` extra memory, in `O(n)` time for any `k`, and returns the guard at the top of the new roster. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** Doing the weekly move `k` times is far too slow: `10^18` steps would take longer than a human life. Think about what happens after exactly `n` weeks.
