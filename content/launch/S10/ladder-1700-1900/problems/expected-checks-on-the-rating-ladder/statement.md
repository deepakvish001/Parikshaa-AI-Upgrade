An airline rates its pilots on levels `0` to `n`. A pilot takes one simulator check at a time. A check taken at level `i < n` ends in one of four ways:

- with chance `a_i` percent the pilot goes up to level `i + 1`;
- with chance `b_i` percent the pilot goes down to level `i - 1`;
- with chance `c_i` percent the pilot falls all the way back to level `0`;
- otherwise the pilot stays at level `i`.

**For each query `(s, t)` with `s < t`, find the expected number of checks a pilot at level `s` takes until reaching level `t` for the first time.** Print it modulo `998244353`: an expected value `P/Q` is printed as `P · Q^(-1)` modulo that prime.

Write the function `expectedChecks(levels, queries)` (in Python and C: `expected_checks`) that returns one value per query.
