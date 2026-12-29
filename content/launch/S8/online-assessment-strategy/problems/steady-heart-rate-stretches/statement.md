**Count the calm stretches among `n` heart readings, one per minute.**

A **stretch** (readings of consecutive minutes) is **calm** when:

- it has **at least `m` readings**, and
- its largest reading minus its smallest reading is **at most `d`**.

Stretches with different start or end minutes count as different, even if the readings look the same.

Write the function `calmStretches(a, d, m)` (in Python and C: `calm_stretches`).
