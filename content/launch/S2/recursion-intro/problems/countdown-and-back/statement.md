You get `n`. A walk goes down a staircase from step `n` to step 1, then turns and goes back up to step `n`, calling out each step number. So step 1 is called **twice in a row**: once on arriving and once on leaving.

You get `n`. **Print `n, n - 1, ..., 1` and then `1, 2, ..., n`, all on one line, separated by single spaces.**

Write it with one recursive function and no loop:

- `downAndBack(n)` adds `n`, then does the whole trip for `n - 1`, then adds `n` again.
- The base case is `n = 0`: there are no steps left, so it adds nothing.

There is always at least one step. The recursion goes at most 5000 calls deep.
