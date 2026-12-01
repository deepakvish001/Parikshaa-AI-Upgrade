Now let values repeat: `7 7 7 7 2 7 7` is a sorted array `2 7 7 7 7 7 7` rotated. Both ideas from the last section break.

- **The turn question stops being monotone.** `a[i] <= a[n - 1]` is `a[i] <= 7`, and that is true everywhere. First true says the turn is at index 0, but the 2 is at index 4. Worked example 2 prints exactly this.
- **The sorted-half test can lie.** When `a[lo]`, `a[mid]` and `a[hi]` are all 7, the left half might be `7 7 7 7`, which is sorted, or `7 2 7 7`, which is not. Nothing we can see tells the 2 cases apart.

The usual fix inside the search: when `a[lo] == a[mid] && a[mid] == a[hi]`, and `a[mid]` is not x, neither end can be x either. So drop both ends: `lo++` and `hi--`. In every other case the old test still works. If `a[lo] <= a[mid]` and the 3 values are not all equal, a turn inside the left half would force `a[lo] == a[mid] == a[hi]`, so the left half is sorted.

This fix moves only 1 step on each side per round, so the worst case is O(n). Worked example 2 measures it on 1000 values, all 7 except a single 2. Searching for the 2 takes up to 501 probes, and searching for a missing 5 among 1000 sevens takes 500. **No method can do better in the worst case.** The single 2 can sit in any of the 1000 cells, and every cell we have not read could be the one.

**What to do with many queries.** Do not pay O(n) for each query. Find the turn **once** with a plain scan: the first i with `a[i] < a[i - 1]`, or 0 if there is no such i. That is O(n), once. Then each query runs the plain template on the 2 sorted runs, `[0, turn - 1]` and `[turn, n - 1]`, in O(log n). The total is O(n + q log n), and the scan never repeats.

> **Note:** On a rotated array without repeats, the first i with `a[i] < a[i - 1]` is the same turn that first true of `a[i] <= a[n - 1]` finds. The scan is just the version that stays correct when values repeat.
