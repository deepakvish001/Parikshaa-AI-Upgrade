## Problem

**For each question find the first day when k posts with consecutive numbers inside the range are linked.**

```text
Input   Output
5 4 3   2 2 4
1 3
3 2
4 5
3 4
1 5 2
1 5 3
3 5 3
```

Day 2 links 3 with 2 and so also 1 with 2. That gives the runs of length 2 and 3. The run 3, 4, 5 needs the tunnel of day 4.

## Understand The Problem

- Linked means joined through any posts, also posts outside the range.
- The k posts must have consecutive numbers.
- A day counts after its tunnel is open.

> **Note:** A group of posts in a row is linked exactly when every neighbouring pair in it is linked.

## Coming Up With The Solution

### Example 1: a pair that links through a far post

Take tunnels 1-5 on day 1 and 5-2 on day 2. Posts 1 and 2 link on day 2 although no tunnel joins them. In the union forest the path between them has the days 1 and 2, and the larger one is the answer for this pair.

**Why this example?** The linking day comes from a path, not from a direct tunnel.

### Brute force

For each question add the tunnels one by one and scan the range after each. This is O(q·m·n), hopeless at 30000.

### Optimal

Let d[i] be the day i and i+1 link. Build a union forest by size without path compression and write on each edge the day it was made. The forest is shallow, and the largest day on the path between two posts is their linking day. A question now asks for the smallest D where d has k-1 entries in a row, all at most D, in places l to r-1. Switch the places on in the order of d in a persistent segment tree that stores the best prefix, suffix and inner run. Binary search over the versions, asking each for the longest run in the range.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-neighbour-numbers-ar-run]]

The time complexity is O((m + n + q log n) log n) and the extra space is O(n log n).

Common mistake: looking for a run of k places instead of k-1.

**Turn a graph that grows into one array of joining days, then search that array.**
