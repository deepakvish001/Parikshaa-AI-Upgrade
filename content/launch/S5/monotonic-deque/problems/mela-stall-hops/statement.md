The Nauchandi mela in Meerut has `n` stalls in one long row, numbered `1` to `n` from the gate. Rinku has rated every stall with a **joy** score `a[i]`: chaat and the giant wheel are positive, and the stall with the loud speaker and the pushy salesman is negative.

Rinku walks from the gate side to the far end and never turns back. He chooses which stalls to **visit**: stalls `i1 < i2 < ... < im`, at least one of them. Two rules spoil the fun:

- His little sister gets bored: two stalls he visits one after the other may be at most `k` apart, so `i(s+1) − i(s) ≤ k`. He walks past the stalls in between without stopping.
- His feet get tired: walking costs `c` joy for every stall of distance, from the first stall he visits to the last one. That is `c · (im − i1)` in all.

So the **total joy** of a walk is `a[i1] + a[i2] + ... + a[im] − c · (im − i1)`. He may start at any stall and stop at any stall.

**Print the largest total joy of any walk.** If every walk loses joy, print the best of them anyway: Rinku must visit at least one stall.

Write the function `bestWalk(a, k, c)` (in Python and C: `best_walk`) that returns this number. Scanning all `k` earlier stalls for every stall is too slow when `n` and `k` are near `10^5`. Totals can reach `10^10`, so use 64-bit integers.
