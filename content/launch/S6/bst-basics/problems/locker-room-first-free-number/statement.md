For every worker, **print the smallest free locker whose number is at least `x`**, the worker's lucky number.

- Lockers are numbered `1, 2, 3, ...` with no upper end.
- The lockers **already taken** are in a tree: smaller numbers on the **left** and larger ones on the **right**, all different.
- Workers only look. Nobody takes a locker, so the list does not change.

Write `freeLockers(n, val, left, right, asks)` (in Python and C: `free_lockers`) that returns one number for each lucky number.
