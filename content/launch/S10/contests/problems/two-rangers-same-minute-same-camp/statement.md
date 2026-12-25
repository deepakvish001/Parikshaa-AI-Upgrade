A forest has `n` camps and `m` one-way trails. Two different camps are in the same **zone** if you can walk from each of them to the other. Every trail takes exactly one minute.

Two rangers start a night duty at two different camps `u` and `v` of the same zone. Every minute **both** must walk along one trail; neither may wait, and neither may step on a camp outside their zone. They may choose their trails as they like, together.

**Count the unordered pairs of camps `{u, v}` of a common zone from which the two rangers can be at the same camp at the same minute.**

Write the function `countPairs(n, trails)` (in Python and C: `count_pairs`) that returns the count.
