An all-night radio concert has `n` songs, one after another. The director has not chosen the ragas yet. He only plans **which songs will share a raga**.

A plan puts the `n` songs into exactly `k` groups. Songs of one group will be sung in one raga, and different groups get different ragas. The groups have no names: two plans are different only if some two songs share a raga in one plan and not in the other.

Listeners should not hear a raga again too soon. So **any `d` songs in a row must all be in different ragas**. In a concert shorter than `d` songs, all songs must be in different ragas.

**Find the number of valid plans, modulo `1000000007`.**

Write the function `countPlans(n, k, d)` (in Python and C: `count_plans`) that returns this number.
