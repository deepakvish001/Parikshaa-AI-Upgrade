For a rangoli contest, `n` diyas are placed on the floor. Diya `i` has a code `a_i`. When two diyas are joined by a mirror strip, the pair shines with brightness `a_i XOR a_j`.

The team may put exactly `k` strips. Each strip joins two **different** diyas, and no two strips join the same two diyas. One diya may take part in many strips.

**Find the largest total brightness of the `k` strips.**

Write the function `brightestPairs(n, k, a)` (in Python and C: `brightest_pairs`) that returns this total.
