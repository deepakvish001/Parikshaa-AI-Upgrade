A trading team has `n` lots of sacks in a godown and one weighing scale. Lot `i` needs `d[i]` minutes and has a cut-off `c[i]`. If its weighing ends at minute `F`, its fine is `w[i] · max(0, F − c[i])` rupees.

Some lots lie on top of others. Each of the `m` rules `u v` says that lot `u` lies on lot `v`, so `u` must be weighed **completely before** lot `v` can start. In every rule `u < v`.

The scale starts at minute `0`, weighs one lot at a time without stopping, and every lot must be weighed. The team chooses the order.

**Make the largest single fine as small as possible, and find that value.**

Write the function `leastWorstFine(d, c, w, rules)` (in Python and C: `least_worst_fine`) that returns it. `rules` holds the pairs `(u, v)` with lots numbered from `0`; in C they come as arrays `u` and `v`.
