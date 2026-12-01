Most binary search bugs pass the sample and fail a hidden test. These are the ones to check every time.

1. **Searching unsorted data.** Binary search never complains; it just gives a wrong answer. Sort first, or prove that the yes/no test flips only once.
2. **`(lo + hi) / 2` in `int`.** Fine on most array indices, broken as soon as `lo` and `hi` are big numbers. Always write `lo + (hi - lo) / 2`.
3. **Mixing the 2 forms.** `hi = n` with `while (lo <= hi)` reads `a[n]`, 1 past the end. `hi = n - 1` with `while (lo < hi)` misses the last candidate. `lo = mid` or `hi = mid` with our closed range can loop forever. Pick the closed form and keep all 5 choices together.
4. **"It found x, so it found the first x."** The template returns some copy. On `42 42 42` it may return the middle one. For the first or the last copy, use `lowerBound`, or wait for the next chapter.
5. **Forgetting the empty answer.** `lower_bound` can return `end()`, index n. `Arrays.binarySearch` can return a negative number. Check before you use the result as an index.
6. **Decoding Java's result wrongly.** −(insertion point) − 1 decodes to `-r - 1`, not `-r`. For r = -1 the insertion point is 0, not 1.
7. **`a.size() - 1` in C++** on an empty vector, as the C++ and Java section shows.
8. **Comparing with the wrong order.** A descending array searched with `a[mid] < x` moves the wrong way every time. Write down which side holds the larger values before you write the move.

**Misconception: "binary search is only for finding a value".** It also answers "where would x go?", "how many values are below x?" and, later, "what is the smallest value that works?". The halving is the same; only the question changes.

**Misconception: "O(log n) is always faster".** For 1 search on unsorted data, sorting first costs O(n log n), more than 1 scan of O(n). Binary search pays off when you **sort once and search many times**.

**Misconception: "2 compares per probe make it slow".** The 3-way compare is 2 comparisons on 1 value already in a register. It is not the cost to worry about; the number of probes is.
