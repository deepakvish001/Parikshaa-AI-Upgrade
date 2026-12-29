There are `n` keys and `m` locks, with `m ≥ n`. Keys have `n` different sizes and locks `m` different sizes. **Every key fits exactly one lock**, the one of the same size; the other `m - n` locks are decoys.

`ask(i, j)` tries key `i` in lock `j`: `0` if it fits, `-1` if the key is smaller than the lock, `1` if it is bigger. Keys cannot be compared with keys, nor locks with locks.

**Return, for every key, the number of the lock it fits.** Keys are numbered `1` to `n`, locks `1` to `m`. You may call `ask` at most `3 * (n + m) * B` times, where `B` is the number of bits of `n` in binary; one more call ends the program with `Too many questions`. That is enough for a method that is fast on average, but not for trying every key in every lock.

Write the function `matchKeys(n, m)` (in Python and C: `match_keys`).
