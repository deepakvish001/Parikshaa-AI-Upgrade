A concert has `n` songs, one after another. A plan only says **which songs share a raga**: it puts the `n` songs into exactly `k` groups. Songs of one group are sung in one raga, and different groups get different ragas. The groups have no names: two plans are different only if some two songs share a raga in one plan and not in the other.

**Any `d` songs in a row must all be in different ragas.** In a concert shorter than `d` songs, all songs must be in different ragas.

**Find the number of valid plans, modulo `1000000007`.**

Write the function `countPlans(n, k, d)` (in Python and C: `count_plans`) that returns this number.
