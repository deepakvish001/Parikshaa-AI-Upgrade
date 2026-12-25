## Problem

**Count the pairs whose difference in size is at most the weakest route between them.**

```text
Input      Output
4          4
5 9 6 20
1 2 4
2 3 3
3 4 15
```

Four pairs fit. Pairs (1,4) and (2,4) cross the route of value 3 and differ by much more than that.

## Understand The Problem

- The path between two libraries is unique.
- Only the smallest route value on it matters, and only the difference of the two sizes.
- The libraries in the middle of the path do not need to match.

> **Note:** Each pair is counted exactly once, at the moment its two libraries become connected.

## Coming Up With The Solution

### Example 1: a short path

Take sizes 4, 12, 6 on a path with route values 9 then 7. Add value 9 first: |4-12| = 8 fits, count 1. Add value 7: library 3 meets the group {4, 12}; only 4 is within 7 of 6, and 12 is within 7 too. So two more pairs, 3 in all.

**Why this example?** It shows that the weakest route is always the one that joins the pair.

### Brute force

Walk the tree from every library. With 30000 libraries this is about 4.5 times 10^8 pairs, too slow.

### Optimal

Sort the routes from strongest to weakest and merge groups with a union-find. At the moment of a merge, the current route is the weakest on every path across the two groups. So count, for each size of the smaller group, the sizes of the larger one in the range. Then add them. Sorted lists do this directly. You can also note that each group is a block in the final merged order and answer all the range counts with one Fenwick sweep.

## Writing The Solution

Read the input, call `exchangePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:book-exchange-pairs-within-wea-run]]

The time complexity is O(n log² n) and the extra space is O(n log n).

Common mistake: inserting the smaller group while still counting it, which counts its own pairs again.

**Add edges from strong to weak, and the weakest edge of a pair is the one that joins them.**
