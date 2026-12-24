A hospital monitor writes one heart reading every minute, `n` readings in all. A nurse calls a **stretch** (readings of consecutive minutes) **calm** when:

- it has **at least `m` readings**, and
- its largest reading minus its smallest reading is **at most `d`**.

**Count the calm stretches.** Stretches with different start or end minutes count as different, even if the readings look the same.

Write the function `calmStretches(a, d, m)` (in Python and C: `calm_stretches`).
