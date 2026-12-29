Count the camp pairs from which two walkers moving together can end up at the same camp.

- `n` camps and `m` one-way trails. Two camps are in the same **zone** if you can walk from each to the other. Every trail takes one minute.
- Two rangers start at two different camps `u` and `v` of the same zone.
- Every minute **both** walk one trail. Neither may wait or leave the zone. They may choose their trails as they like, together.

**Count the unordered pairs `{u, v}` of a common zone from which the two can be at the same camp at the same minute.**

Write the function `countPairs(n, trails)` (in Python and C: `count_pairs`) that returns the count.
