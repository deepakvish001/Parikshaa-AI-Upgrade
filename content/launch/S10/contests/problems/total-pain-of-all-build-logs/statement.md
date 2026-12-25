A build server writes one letter a day: `P` (the build passed) or `F` (it failed). A log for `n` days is a string of `n` such letters. The team never lets more than `k` failed days come in a row, so only logs that obey this rule are **possible**.

The **pain** of a log is `f * f`, where `f` is the total number of `F` days in it.

**Find the sum of the pain of all possible logs of length `n`, modulo `1000000007`.**

Write the function `releasePain(n, k)` (in Python and C: `release_pain`) that returns this sum.
