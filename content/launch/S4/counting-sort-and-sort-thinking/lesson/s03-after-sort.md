Sorting costs O(n log n), once. After it, many questions need just 1 pass, because sorted order puts related values next to each other.

- **Closest pair.** The 2 values with the smallest difference are always neighbours in sorted order. Why: if a ≤ b ≤ c, then b - a ≤ c - a, so the value in between is always at least as close. Check only the n - 1 neighbour pairs, not all n(n - 1)/2 pairs.
- **Repeats and distinct values.** Equal values end up in 1 block, a **run**. Walk with 2 indices: `j` moves right while `a[j] == a[i]`, so the run is `a[i..j-1]` and its length is j - i. The number of runs is the number of distinct values.
- **Gaps and missing numbers.** Between the neighbours a[i] and a[i + 1], the gap is a[i + 1] - a[i], and the numbers a[i] + 1 to a[i + 1] - 1 are missing. 1 pass finds all of them.
- **Median and k-th smallest.** After sorting, the k-th smallest is `a[k - 1]`, and the median of an odd n is `a[n / 2]`.
- **Do 2 lists hold the same values?** Sort both and compare them place by place.

**Worked example 2.** A Pune bus depot writes down the minute (after 6:00) when each of 11 buses came in: `48 15 92 33 15 70 61 33 88 7 33`. Sorted, that is `7 15 15 33 33 33 48 61 70 88 92`.

- The closest 2 arrivals are 15 and 15, with gap 0. A repeat always gives the smallest possible gap, 0, and the neighbour scan finds it.
- The program also checks the answer the slow way. All 55 pairs give the same gap 0, while the sorted way looked at only 10 neighbour pairs.
- The repeats are 15 twice and 33 three times. There are 8 distinct minutes, and the median is 33.

For n = 2 · 10^5, the slow way is about 2 · 10^10 checks. The sort plus 1 pass is about 4 · 10^6 steps.

> **Note:** The run loop `while (j < n && a[j] == a[i]) j++;` checks `j < n` first. With the 2 tests swapped, the last run reads `a[n]`, past the end of the array.
