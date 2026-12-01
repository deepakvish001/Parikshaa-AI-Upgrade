2 sorted arrays, A of size n and B of size m. We want the k-th smallest value of both together, or their median, **without merging them**. A merge costs O(n + m); a binary search costs O(log n).

**The idea: a partition.** The k smallest values of both arrays together are the first i values of A and the first j = k − i values of B, for some i. Only i is unknown. We cannot take more than an array holds, so i runs from `max(0, k - m)` to `min(k, n)`.

When is a split right? Every value we took must be at most every value we left. Inside 1 array that is free, because it is sorted. Across the 2 arrays we need 2 checks: `A[i - 1] <= B[j]` and `B[j - 1] <= A[i]`. A value that does not exist counts as minus infinity on the "took" side and plus infinity on the "left" side.

**The predicate.** Let `ok(i)` be `B[j - 1] <= A[i]`: "taking i values from A is enough". As i grows, `A[i]` grows and `B[j - 1]` shrinks, because j shrinks. So ok is F…F T…T, and we want its first true. At `i = min(k, n)` it is always true: either j = 0 and there is no `B[j - 1]`, or i = n and there is no `A[i]`. So that end of the range is the default. At the first true i, ok(i − 1) was false, which means `B[j] > A[i - 1]`: the other check holds too. The k-th smallest is then the larger of the 2 values just before the cut, `max(A[i - 1], B[j - 1])`.

**The median.** Let the total be T = n + m. If T is odd, the median is the k-th smallest for k = (T + 1) / 2. If T is even, it is the average of the k-th for k = T / 2 and for k = T / 2 + 1. 1 search is enough even then: after the cut for k = T / 2, the next value is `min(A[i], B[j])`. Worked example 4 simply calls the search twice.

**Worked example 4** reads 2 sorted lists of marks from the input. The sample has A = `35 48 52 61 70 84 93` and B = `40 44 58 66 77 90`, 13 marks, so the median is the 7th smallest, k = 7. i runs from 1 to 7.

| lo | hi | mid = i | j | `B[j - 1]` | `A[i]` | ok? | move |
|---|---|---|---|---|---|---|---|
| 1 | 7 | 4 | 3 | 58 | 70 | yes | ans = 4, hi = 3 |
| 1 | 3 | 2 | 5 | 77 | 52 | no | lo = 3 |
| 3 | 3 | 3 | 4 | 66 | 61 | no | lo = 4 |

The answer is i = 4 and j = 3: `35 48 52 61` from A and `40 44 58` from B. The median is max(61, 58) = 61, after 3 probes. Then the program checks every k from 1 to 13 against a plain merge. Change the input: make 1 list empty, or give an even total, and it prints the lower median, the upper median and their average.
