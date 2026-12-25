## Problem

**Find a circle of friends and a leader so that the boxes not touching the leader add to a multiple of `k`.**

```text
Input    Output
5 9 2    3
1 2 4    3 2 1
2 3 10
3 4 2
4 5 6
1 3 5
1 4 7
2 4 8
2 5 1
3 5 9
```

The circle is 3, 2, 1 with leader 3. Only the box between 2 and 1 counts, and 4 is even.

## Understand The Problem

- The circle has at least 3 different kids.
- The two boxes at the leader do not count.
- `m > k · (n - 1)` is a promise, and it makes a circle certain.

> **Note:** With 3 kids only one box counts.

## Coming Up With The Solution

### Example 1: one kid above a path

Let k = 2 and let kids 1, 2, 3 stand on a path with boxes 3 and 5. Their path sums are 0, 3 and 8, so modulo 2 they are 0, 1, 0. Kid 4 is a friend of all three. Kids 1 and 3 have equal sums, so 4, 3, 2, 1 is a circle with leader 4: the counted boxes add to 8.

**Why this example?** Three friends and only two remainders: two of them must agree.

### Brute force

Growing every line of friends from every leader is exponential. With 30 kids it never ends.

### Optimal

Walk the club depth first. Then every pair of friends joins a kid with one of its ancestors. All `m` pairs go up from only `n - 1` kids (the first kid has nobody above), so some kid has at least `k + 1` friends above it. Give each kid its path sum modulo `k`. There are `k` remainders, so two of these friends agree, and the tree path between them adds to a multiple of `k`. The kid closes the circle as the leader.

## Writing The Solution

Read the input, call `circleWithLeader`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chocolate-circle-one-leader-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using a breadth-first tree. There a friend is often not an ancestor, so the path between two friends is not a straight line.

**Count edges per vertex in the DFS tree; the vertex with the most of them does the job.**
