**Find the largest total brightness of exactly `k` mirror strips.**

- There are `n` diyas. Diya `i` has a code `a_i`.
- A strip joins two **different** diyas, and that pair shines with brightness `a_i XOR a_j`.
- No two strips join the same two diyas.
- One diya may take part in many strips.

Write the function `brightestPairs(n, k, a)` (in Python and C: `brightest_pairs`) that returns this total.
