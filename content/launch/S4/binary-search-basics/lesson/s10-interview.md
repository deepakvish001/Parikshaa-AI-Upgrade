Binary search shows up in 2 ways. In interviews you are often asked to **write it on a whiteboard** without bugs, and then to change it a little: a descending array, the first copy, an insertion point, a rotated array. Interviewers watch for the 3 classic bugs: the middle, the loop condition and the moves. Say the invariant out loud while you write: "if x is here, it is between `lo` and `hi`".

In contests it is mostly a **tool inside a bigger solution**. Sort once, then answer each query with 1 or 2 searches, so the total is O((n + q) log n). Typical phrases: "for each query", "how many values are at most", "the nearest", "the k-th", and limits like n, q ≤ 2 · 10^5 that rule out a scan per query.

A good habit before you submit: test your search on an **empty range**, 1 element, x smaller than everything, x larger than everything, x missing in the middle, and x appearing many times.
