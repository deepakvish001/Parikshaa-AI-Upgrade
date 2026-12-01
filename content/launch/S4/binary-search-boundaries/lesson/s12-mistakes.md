These are the mistakes that break boundary searches most often. Each one passes the sample and fails a hidden test.

- **Stopping at the first match.** On `8 8 8 8`, the old template returns index 1, not the first copy. For first and last, a match only updates `ans`, and the search goes on.
- **Reading `a[ans]` without checking the default.** First true returns n when nothing is true, and last true returns -1. `a[n]` and `a[-1]` are outside the array. Check `ans < n` or `ans >= 0` first.
- **The predicate points the wrong way.** First true needs F…F T…T. If you run first true on `a[i] <= x`, which is T…T F…F, you get index 0 or nonsense. Draw the F and T row for a small array before you code.
- **`partition_point` with first true's predicate.** It wants the true part first. Pass `v < x`, not `v >= x`, to land on the first value ≥ x.
- **`a[lo] < a[mid]` in the rotated search.** On `3 1`, searching 1 fails: with `lo = mid = 0` the strict test says the left half is not sorted. Write `a[lo] <= a[mid]`.
- **The turn predicate with repeats.** `a[i] <= a[n - 1]` is not monotone once values repeat: on `7 7 7 7 2 7 7` it says the turn is 0. Use the scan for the turn, or the repeat fix inside the search.
- **Believing repeats still give O(log n).** With repeats, a rotated search is O(n) in the worst case. If there are many queries, find the turn once, then search the 2 runs.
- **Forgetting what "peak" means with equal neighbours.** The peak search finds a cell no neighbour beats. If the problem wants a cell strictly higher than both neighbours, `4 4 4` has none, and no search can find one. Read the statement's rule for equal values.
- **An unclamped range in the partition search.** i must stay in `[max(0, k - m), min(k, n)]`. Starting at 0 or ending at k reads `B[k - 1]` when B is too short, or `A[i]` past the end.
- **`int` for a search on values.** A range up to 10^18 overflows `int` at once. Use `long long` in C++ and `long` in Java for `lo`, `hi`, `mid` and `ans`.

A test plan that catches all of these: an array of 1 value, 2 values in both orders, every value equal, x smaller than everything, x larger than everything, x missing in the middle, x in a long block of repeats, a rotation by 0, and a rotation that leaves 1 value in the second run.
