In a gully cricket game, the runs of an over pass through score rules before they are written down. The rules are decorators, and **the order in which they are stacked changes the score**.

**Write two decorators, `powerplay(fn)` and `penalty(fn)`.** The decorated function takes `runs` and returns a number.

Both write to the list `log`, which the program has already made:

1. append `in P` (powerplay) or `in F` (penalty), before calling `fn`;
2. call `fn(runs)` once;
3. change the value it returned: `powerplay` doubles it, `penalty` takes away `5` but never goes below `0`;
4. append `out P v` or `out F v`, where `v` is the changed value, and return `v`.

The program around them is written for you. For every over it stacks the decorators named by a word such as `PFP` on the plain batting function. The first letter is the **top** `@` line. Then it prints the log, and at the end the total score.
