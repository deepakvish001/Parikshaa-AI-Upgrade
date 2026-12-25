In a seized vault a detective finds `n` keys and `m` locks, with `m ≥ n`. Keys have `n` different sizes, locks have `m` different sizes. **Every key fits exactly one lock** (the one of the same size). The other `m - n` locks are decoys that no key fits. Nobody can see which size is which.

The only test is to try a key in a lock. `ask(i, j)` returns `0` if key `i` fits lock `j`, `-1` if the key is smaller than the lock, and `1` if the key is bigger. Keys cannot be compared with keys, nor locks with locks.

**Return, for every key, the number of the lock it fits.** Keys are numbered `1` to `n`, locks `1` to `m`. You may call `ask` at most `3 * (n + m) * B` times, where `B` is the number of bits of `n` in binary; one more call ends the program with `Too many questions`. The limit is enough for a method that is fast on average, but not for trying every key in every lock.

Write the function `matchKeys(n, m)` (in Python and C: `match_keys`).
