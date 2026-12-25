A post office gives its telegrams the serial numbers `1, 2, ..., n`. A clerk puts one red mark on a serial `x` for **every different prime** `p` such that `p * p` divides `x`. For example, `72 = 8 * 9` gets two marks (for the primes 2 and 3), `16` gets one mark, and `30` gets none.

**Count the serial numbers from `1` to `n` that carry exactly `K` marks.** If there is no such serial, the answer is `0`.

Write the function `countMarked(n, K)` (in Python and C: `count_marked`).
