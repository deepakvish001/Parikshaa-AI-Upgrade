In interviews, this chapter is the second half of every binary search question. After "write binary search", the follow-up is almost always 1 of these: the first and last position of a value, the count of a value, search in a rotated array, the minimum of a rotated array, a peak element, or the median of 2 sorted arrays. The last one is a known hard question. A clean partition with a clear predicate stands out.

What interviewers listen for:

- **The predicate, said out loud.** "I want the first i where `a[i] >= x`; it is false and then true, so first true works."
- **The default.** "If nothing is true, `ans` stays n, and I check that before I read the array."
- **A proof sketch.** "Everything left of `lo` is false, everything right of `hi` is true."
- **The repeat question.** For a rotated array, say on your own that repeats make the worst case O(n), and why.

In contests, boundary searches hide inside bigger problems. Typical phrases: "the earliest day", "the last position", "how many values lie between", "the k-th smallest", "after the shift", "the highest point". Limits like n, q ≤ 2 · 10^5 rule out a scan per query, so the plan is: prepare once (sort, prefix sums, the turn, the peak), then answer each query with 1 or 2 boundary searches, for O((n + q) log n) in total.
