## Problem

**After every day's track change, give coal to the jetty's group, and report each workshop's total.**

```text
Input    Output
4 4      23 18 11 1
2 3 5
1 2 10
3 4 1
2 3 7
```

In sample 1 workshop 1 gets 5, 10, 1 and 7, which is 23, while workshop 4 is connected only on day 3.

## Understand The Problem

- A change lays a missing track or removes an existing one.
- Coal is given after the change of the same day.
- Totals can reach 4 times 10^13.

> **Note:** All days are known in advance, so every track is open during fixed intervals.

## Coming Up With The Solution

### Example 1: a small group that joins and leaves

Take 3 workshops. Lay 2-3 on day 1 with 8 sacks, lay 1-2 on day 2 with 5, wash 2-3 on day 3 with 2. Workshop 1 gets 8, 5, 2, that is 15. Workshop 2 gets 5 and 2, that is 7. Workshop 3 gets only 5.

**Why this example?** Workshop 3 must not receive the coal of days before it was connected.

### Brute force

Search from the jetty every evening. With 30000 workshops and 40000 days that is about a billion visits.

### Optimal

Put each interval on a segment tree over days. Walking down, join groups by size without path compression. At a leaf add the sacks to the root of workshop 1. When a join is made, remember the parent's tag. When it is undone, the child's tag grows by what the parent gained meanwhile.

## Writing The Solution

Read the input, call `coalSacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coal-boat-sacks-open-cart-trac-run]]

The time complexity is O(q log q log n) and the extra space is O(n + q log q).

Common mistake: handing the parent's whole tag to the child, including coal from before the join.

**A lazy tag survives undo if you remember its value at the time of joining.**
