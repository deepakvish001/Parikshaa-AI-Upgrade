- **Halving**: on sorted data, 1 compare with the middle throws away half of the range. At most floor(log2 n) + 1 probes: 20 for 10^6 values, 30 for 10^9.
- **The template**: `lo = 0`, `hi = n - 1`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, a 3-way compare, `lo = mid + 1` or `hi = mid - 1`, and -1 when the loop ends.
- **The invariant**: if x is in the array, it is in `[lo, hi]`. When the loop ends, `lo` is the insertion point.
- **The traps**: `(lo + hi) / 2` overflows; a move like `lo = mid` can loop forever; `lo < hi` misses the last cell.
- **The library**: C++ `lower_bound` / `upper_bound` return iterators, so subtract `a.begin()`, and the count is `upper - lower`. Java `Arrays.binarySearch` is our template: some copy on duplicates, −(insertion point) − 1 when missing. Write your own `lowerBound` with the same loop and an `ans` variable.
- **Dry run**: write `lo`, `hi`, `mid` and `a[mid]` for each probe; the range must shrink every row.

**What comes next.** The next chapter, `binary-search-boundaries`, finds the first and the last occurrence, and the first index where any yes/no test becomes yes. After that comes **binary search on the answer**: searching over a number, like the smallest speed or the largest size, instead of an index.

The revision card below holds the template and its traps in 1 place. Go through it again before the problems.
