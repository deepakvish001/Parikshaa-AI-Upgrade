## Problem

**For each stretch, find the first day when its own open posts cover every point within g.**

```text
Input    Output
3 3      3
5 1 9    1
0 10 2   -1
4 7 2
2 4 1
```

After day 3 the posts 1, 5, 9 leave ends of 1 and gaps of 4, which fits reach 2 for `[0, 10]`.

## Understand The Problem

- Only posts with `l <= p <= r` count for that request.
- Coverage is for all real points, so a gap of `2g` is fine and `2g + 1` is not.
- A stretch with no post inside is never covered.

> **Note:** Opening a post never uncovers a point, so the days split into "no" and then "yes".

## Coming Up With The Solution

### Example 1: the middle gap

Posts 2 and 9 inside `[0, 10]` with `g = 3`. The ends are 2 and 1, both fine. The gap is 7, more than 6, so the point 5.5 is too far.

**Why this example?** The ends pass and only the gap between neighbours fails.

### Brute force

Open the posts day by day for each request and check all gaps. With 5000 of each this is far too slow.

### Optimal

The stretch is covered exactly when the first inside post is within `g` of `l`, the last within `g` of `r`, and no two neighbours are more than `2g` apart. Put the post positions in sorted order in a segment tree. A node keeps the first and last open post and the largest gap; joining two children also looks at the gap between them. Binary search all requests together: each round opens the posts day by day and asks the requests whose middle day it is.

## Writing The Solution

Read the input, call `coverDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:day-no-point-is-far-from-post-run]]

The time complexity is O((m + q) log² m) and the extra space is O(m + q).

Common mistake: forgetting the gap across two tree blocks, or using `2g` at the ends.

**Gaps can be merged like sums, so a segment tree can answer "is this range dense enough".**
