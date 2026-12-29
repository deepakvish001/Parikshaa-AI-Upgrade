There are `k` dancers and `m` slots; slot `j` lasts `minutes[j]` minutes, and dancer `i` can come to slot `j` only if `can[i][j]` is `1`. **Find the share of every dancer in the fair plan.**

- The minutes of a slot can be cut into any pieces, also fractions, and given to dancers who can come to that slot. No minute is given to two dancers.
- The **share** of a dancer is the total time he or she gets.
- In the fair plan the smallest share is as large as possible. Among such plans, the second smallest share is as large as possible, then the third, and so on.
- The shares of the fair plan are always the same, even when the cutting is not.

Give each share as a fraction `p/q` in lowest terms, as the pair `p q`. Zero is `0 1`.

Write the function `fairShares(k, m, minutes, can)` (in Python and C: `fair_shares`).
