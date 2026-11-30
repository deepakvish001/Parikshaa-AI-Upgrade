**Worked example 2: the nearest free seat.** Seats 1 to 10 are free. A request for x gets the smallest free seat ≥ x, or "none". The operations: find the nearest value ≥ x, then delete it. A sorted `vector` finds it fast, but each erase shifts O(n) values. An ordered set does both in O(log n). In Java, `ceiling` returns an `Integer` that is `null` when there is no seat: put it in an `int` and the program crashes.

**Worked example 3: the 3rd largest score so far.** After each score, print the 3rd largest so far, or −1. Keep a min-heap of at most 3 scores: its top is the answer, and each step is O(1). C++ needs `greater<int>` for that, because `priority_queue` puts the largest on top. Java's `PriorityQueue` is already a min-heap.

**Dry run: 1 statement, 3 candidates.** 8 commands mix `add x`, `has x` and `smallest`. The program counts how many values each candidate would look at:

| Candidate | `add` | `has` | `smallest` |
|---|---|---|---|
| unsorted `vector` | 1 | scan until found | scan all |
| hash set | 1 | 1 | scan all |
| ordered set | about log₂ n | about log₂ n | 1 |

With 4 values the totals are 19, 14 and 14. For 200000 adds and 200000 `smallest` queries they become about 4 · 10^10, 4 · 10^10 and 3.5 · 10^6.
