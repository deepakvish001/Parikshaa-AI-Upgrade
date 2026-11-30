In the hostel, the staircase from the roof to the ground floor has `n` steps, numbered `n` at the top and 1 at the bottom. Tanvi plays a game on it: she walks **down** from step `n` to step 1, calling out each step number as she lands on it. At step 1 she turns, and walks **back up** to step `n`, calling each step number again as she leaves it.

So step 1 is called **twice in a row**: once when she arrives and once when she leaves.

You get `n`. **Print `n, n - 1, ..., 1` and then `1, 2, ..., n`, all on one line, separated by single spaces.**

Write it with one recursive function and no loop:

- `downAndBack(n)` adds `n`, then does the whole trip for `n - 1`, then adds `n` again.
- The base case is `n = 0`: there are no steps left, so it adds nothing.

There is always at least one step. The recursion goes at most 5000 calls deep.
