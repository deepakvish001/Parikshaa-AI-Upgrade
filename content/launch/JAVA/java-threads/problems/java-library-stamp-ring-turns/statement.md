`k` helpers sit in a circle in the library, numbered `1` to `k`, and each is a thread. They stamp new books one at a time. Helper `i` has ink for exactly `quota[i]` stamps.

The first stamp is made by the lowest numbered helper who has ink, and the turn goes upwards (after `k` comes `1`). After every stamp whose number (counted from 1 over all helpers) is a multiple of `r`, the direction turns round. If `r` is `0` it never turns. The next turn goes to the nearest helper **who still has ink** in the current direction; this may be the same helper again if nobody else has any.

**Write the class `StampRing`.** It has the constructor `StampRing(int[] quota, int r)` and the method `boolean stamp(int id, Runnable press) throws InterruptedException`, where `id` runs from `0` to `k-1`. If helper `id` has no ink left, return `false` at once. Otherwise wait for this helper's turn, run `press.run()` once, pass the turn and return `true`.

Each thread calls `stamp` again and again until it gets `false`. The program starts the threads from helper `k` down to helper `1`, and prints `STUCK` if no stamp happens for a while.
