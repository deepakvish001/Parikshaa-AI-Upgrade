For each query, find the expected number of tests needed to go from level `s` to level `t` for the first time.

Levels run from `0` to `n`. One test is taken at a time. A test at level `i < n` ends in one of four ways:

- with chance `a_i` percent you go up to level `i + 1`;
- with chance `b_i` percent you go down to level `i - 1`;
- with chance `c_i` percent you fall all the way back to level `0`;
- otherwise you stay at level `i`.

**For each query `(s, t)` with `s < t`, return the expected number of tests.** Give it modulo `998244353`: an expected value `P/Q` is printed as `P · Q^(-1)` modulo that prime.

Write the function `expectedChecks(levels, queries)` (in Python and C: `expected_checks`) that returns one value per query.
