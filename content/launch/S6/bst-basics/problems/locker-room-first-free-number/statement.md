An office locker room lists the lockers **already taken** in a tree: below every number, smaller ones are on the **left** and larger ones on the **right**. All numbers are different. Lockers are numbered `1, 2, 3, ...` with no upper end.

Each new worker names a lucky number `x` and wants the **smallest free locker whose number is at least `x`**. The workers only look; nobody takes a locker yet, so the list does not change.

**Print the locker for every worker.**

Write the function `freeLockers(n, val, left, right, asks)` (in Python and C: `free_lockers`) that returns one number for each lucky number.
