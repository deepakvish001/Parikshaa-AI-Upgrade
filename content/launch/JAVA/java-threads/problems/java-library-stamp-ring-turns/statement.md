Make `k` threads stamp one at a time, passing the turn round a circle that sometimes reverses.

Helpers are numbered `1` to `k`; helper `i` has ink for exactly `quota[i]` stamps.

- The first stamp is by the lowest numbered helper with ink, and the turn goes upwards (after `k` comes `1`).
- After each stamp whose number (counted from 1 over all helpers) is a multiple of `r`, the direction turns round. If `r` is `0` it never turns.
- The next turn goes to the nearest helper **who still has ink** in the current direction; it may be the same helper if nobody else has any.

**Write the class `StampRing`** with the constructor `StampRing(int[] quota, int r)` and the method `boolean stamp(int id, Runnable press) throws InterruptedException`, where `id` runs from `0` to `k-1`. If helper `id` has no ink left, return `false` at once. Otherwise wait for its turn, run `press.run()` once, pass the turn and return `true`.

Each thread calls `stamp` until it gets `false`. The program starts the threads from helper `k` down to `1`, and prints `STUCK` if no stamp happens for a while.
