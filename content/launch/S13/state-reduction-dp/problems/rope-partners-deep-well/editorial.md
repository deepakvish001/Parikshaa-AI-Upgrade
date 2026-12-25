## Problem

**After every change, pair all explorers without quarrelling pairs at the smallest rope cost.**

```text
Input              Output
6 4                110
40 10 25 5 60 30   100
1 5                115
5 1                115
2 4
3 6
```

The sorted pairs cost 100. If 40 and 60 quarrel, their pair joins the pair 25, 30 for the gap 40 − 30 = 10. If 5 and 10 quarrel, joining costs 25 − 10 = 15.

## Understand The Problem

- Only quarrels inside a sorted pair can hurt.
- An unbroken pair may be used to help a neighbour.
- `-1` is possible only for `n = 2`.

> **Note:** Each explorer has at most one quarrel at a time. The proof needs this.

## Coming Up With The Solution

### Example 1: one gap for two pairs

Take depths 1, 1, 11, 11, 20, 20, 32, 32. The gaps between the pairs are 10, 9 and 12. If the first two pairs are broken, the gap 10 mends both. The nearer gap 9 would mend only the second one.

**Why this example?** The cheapest gap for one pair can be the wrong choice for the line.

### Brute force

Trying all pairings is possible only for about a dozen explorers.

### Optimal

Let `t` be a broken sorted pair. Its people need partners outside, so a rope crosses the gap before or after `t`. The number of ropes over a gap between pairs is even, so there are two, and that adds the gap once. So the cost is at least the base plus the gaps of a set that touches every broken pair. Such a set is enough, too. In a chain, drop a middle gap, so groups have 4 or 6 people. For four sorted people `0-2, 1-3` or `0-3, 1-2` is always allowed, and six work in the same way. Now a stretch needs only four numbers: is the gap before it taken, is its last gap taken. A segment tree glues them after each change.

## Writing The Solution

Read the input, call `ropeBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rope-partners-deep-well-run]]

The time complexity is O(n log n + q log n) and the extra space is O(n).

Common mistake: stopping at groups of four.

**Show that trouble stays local, and a big matching becomes a line.**
