A village radio station keeps a log of the songs it plays. Each song has a one-letter code, so the log is one string `s` of lowercase letters.

A **run** is a non-empty block of neighbouring letters in the log. The manager calls a run a habit if it appears in the log **exactly** `k` times. The appearances may overlap. Runs with the same letters are the same run.

**Count the different runs that appear exactly `k` times.**

Write the function `countRuns(s, k)` (in Python and C: `count_runs`) that returns this count.
