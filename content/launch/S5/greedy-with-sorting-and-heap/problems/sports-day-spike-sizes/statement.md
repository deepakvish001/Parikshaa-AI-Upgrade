Give out shoes so that as many runners as possible get a pair in their size range.

There are `n` runners. Runner `i` fits any size **from `l[i]` to `r[i]`**, both included. There are `m` pairs, pair `j` with one size, a whole number from 1 to `10^9`. **Each runner gets at most one pair, and each pair goes to at most one runner.**

There are `t` schools. **For each, print the largest number of runners who can get a fitting pair.**

Write `mostRunners(lo, hi, sizes)` (in Python and C: `most_runners`). A school has up to `10^5` runners and `10^5` pairs, so trying every pair for every runner is too slow.
