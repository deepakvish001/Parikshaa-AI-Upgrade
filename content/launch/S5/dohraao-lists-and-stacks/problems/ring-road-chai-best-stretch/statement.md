Find the largest total earnings from at most `k` stops in a row on a ring.

The ring has `n` stops numbered `1` to `n` clockwise; after `n` comes `1`. Stop `i` earns `a_i` rupees, which can be **negative**.

- Start at any stop and move **clockwise** without skipping.
- Work **at least 1** and **at most `k`** stops.
- No stop twice (so `k ≤ n`).

The stretch may pass from stop `n` to stop `1`. **Print the biggest total of one stretch.** If every stop loses, one stop is still worked, so the answer is negative.

Write `bestStretch(a, k)` (in Python and C: `best_stretch`). There can be `10^5` stops and a total can reach `10^{10}`: use 64-bit integers (`long long` in C++ and C, `long` in Java). Trying every start and length is about `n · k` steps, too slow.
