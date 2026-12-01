Each round of the search halves `[lo, hi]`, and each round calls the check once. So the time is

**time = (number of probes) × (time of 1 check) ≈ log2(hi - lo + 1) × check.**

| range of answers | probes, about | with an O(n) check, n = 2 · 10^5 |
|---|---|---|
| 10^3 | 10 | 2 · 10^6 steps |
| 10^9 | 30 | 6 · 10^6 steps |
| 10^18 | 60 | 1.2 · 10^7 steps |

The range of answers barely matters: even 10^18 needs only 60 probes. Compare that with trying every answer: a scan over x = 1, 2, 3, ... costs (answer) × check, which is 10^9 × 2 · 10^5 steps in the worst case. That will never finish.

So the cost of a search on the answer is set almost only by the check:

- an **O(n) greedy check** gives **O(n log(range))**;
- if the input must be **sorted** first, add O(n log n) once, before the search. Never sort inside the check: that would make it O(n log n × log(range));
- a check that sums `min(a[i], x)` or counts `x / t[i]` over n values is O(n);
- a check that itself runs 2 pointers on a sorted array is O(n), and the whole search is again O(n log(range)).

Memory is the input plus O(1), since the check only counts.

**A quick sanity check.** Before you code, multiply: probes × n. If it is below about 10^8, the idea is fast enough. With n = 10^5 and answers up to 10^18 it is 60 × 10^5 = 6 · 10^6, which runs in a few milliseconds.

In worked example 2 you can watch the probe count: 60 for N = 10^18, 57 for N near 1.2 · 10^17, and 1 for N = 0, where `lo = hi = 0`.
