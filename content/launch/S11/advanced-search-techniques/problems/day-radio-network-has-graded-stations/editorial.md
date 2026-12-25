## Problem

**For each request, find the first day when the network of u holds k stations with a grade in the range.**

```text
Input     Output
4 3 4     3
5 2 8 6   2
1 2       -1
3 4       0
2 3
1 5 9 2
3 6 8 2
1 1 1 1
2 2 2 1
```

Day 1 links 1 and 2, day 2 links 3 and 4, day 3 joins the two groups. Grades 5 to 9 reach two for station 1 only on day 3.

## Understand The Problem

- Grades are fixed; only the networks change.
- Day 0 means before any link.
- The range `lo..hi` includes both ends.

> **Note:** A network never loses a station, so the count only grows and the day can be binary searched.

## Coming Up With The Solution

### Example 1: two small groups

Lists `[1]`, `[2]`, `[3]`. Linking 2 and 3 gives `[2, 3]`, then linking 3 and 1 gives `[2, 3, 1]`. Every network so far is a block of this order.

**Why this example?** It shows that appending lists keeps old networks together.

### Brute force

Replay the links for each request and count. That is q times m, tens of millions of link replays.

### Optimal

First run all unions, appending the member list of the smaller root to the bigger one, and lay out the final lists one after another. Each network of any day is then a block starting at its root. A segment tree that keeps the grades of every node sorted counts grades in `[lo, hi]` inside a block with two binary searches per node. Now binary search all requests together: in each round replay the unions from the start and test each request at its middle day.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:day-radio-network-has-graded-s-run]]

The time complexity is O((m + q · log² n) log m) and the extra space is O(n log n + m + q).

Common mistake: starting the search at day 1, or joining stations instead of roots.

**An order built from the merges turns changing sets into fixed ranges.**
