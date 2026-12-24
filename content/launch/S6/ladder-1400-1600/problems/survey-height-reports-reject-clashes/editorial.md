## Problem

**Answer height-difference questions from the accepted reports and count the reports that clash.**

```text
Input      Output
4 7        unknown
1 1 2 5    6
1 3 4 2    -6
2 1 4      1
1 2 3 -1
2 1 4
1 4 1 0
2 4 1
```

Points 1 and 4 are unlinked at first. Three reports link all four points, giving 6. The report saying 1 is 0 above 4 clashes with -6 and is thrown away.

## Understand The Problem

- A clash needs the two points to be already linked by accepted reports.
- A repeat of a known difference is accepted and not counted.
- The difference from a point to itself is 0.

> **Note:** Sums of differences reach billions, so use 64 bits.

## Coming Up With The Solution

### Example 1: two groups joined by one report

Say B is 3 above A, and D is 4 above C. A report says C is 10 above B. Then D is 3 + 10 + 4 = 17 above A. A later report that D is 15 above A clashes.

**Why this example?** It joins two groups, so the offsets on both sides matter.

### Brute force

Keep accepted reports as a graph and search from `a` to `b` for every line. On a long chain each search walks thousands of points, too slow.

### Optimal

Keep a disjoint set where `above[x]` is the height of `x` minus that of its parent. A find returns the leader and rewrites `above[x]` as the height over the leader. For a question, equal leaders give `above[b] - above[a]`. For a report with different leaders, hang `rb` under `ra` with `above[rb] = above[a] + d - above[b]`. With equal leaders, compare and count a clash.

## Writing The Solution

Read the input, call `heightReports`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:survey-height-reports-reject-c-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: writing `above[rb] = d`. That forgets where `a` and `b` stand inside their groups.

**Store differences to the parent, and add them up while you compress.**
