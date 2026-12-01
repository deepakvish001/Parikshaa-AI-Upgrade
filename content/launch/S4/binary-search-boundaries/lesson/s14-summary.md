- **First true**: `ans = hi + 1`; if `ok(mid)` then `ans = mid; hi = mid - 1`, else `lo = mid + 1`. **Last true**: `ans = lo - 1`; if `ok(mid)` then `ans = mid; lo = mid + 1`, else `hi = mid - 1`. Same closed template, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`.
- The predicate must be monotone: F…F T…T for first true, T…T F…F for last true. Last false = first true − 1.
- **First and last copy of x**: first true of `a[i] >= x` and last true of `a[i] <= x`. Count = `last - first + 1`, which is 0 by itself when x is missing.
- **Rotated, no repeats**: if `a[lo] <= a[mid]` the left half is sorted, else the right half is. The turn is first true of `a[i] <= a[n - 1]`.
- **Rotated with repeats**: when `a[lo] == a[mid] == a[hi]`, drop both ends. Worst case O(n), and nothing beats it; for many queries, find the turn once by a scan.
- **Peak**: first true of `a[i] > a[i + 1]` on `[0, n - 2]`, default n − 1. It finds the maximum of a bitonic array and some peak of any array without equal neighbours.
- **Partition**: take i from A and j = k − i from B, with i in `[max(0, k - m), min(k, n)]`. First true of `B[j - 1] <= A[i]`; the k-th smallest is `max(A[i - 1], B[j - 1])`.
- **C++**: `lower_bound`, `upper_bound`, `equal_range`, and `partition_point`, which wants the true part first. **Java**: write `firstTrue` and `lastTrue` yourself; `long` for ranges up to 10^18.

The revision card below holds the same facts in 1 place. Read it before the practice problems. Then try the hands-on task: it needs a peak, a first true and a last true, all in 1 program.
