## Problem

**After each change, find the shortest allowed walk that lets everyone vote.**

```text
Input     Output
4 3 2     2
0 0 0 0   2
4 5       -1
1 3
2 4
```

In sample 1 the single queue of 5 at booth 4 needs booths 4, 1 and 2 with 2 places each.

## Understand The Problem

- Walking is only clockwise and may pass from `n` to 1.
- A queue may split over several booths.
- `-1` depends only on the total.

> **Note:** The changes stay, so each one updates the same circle.

## Coming Up With The Solution

### Example 1: one heavy block

Take `c = 4` and queues 9, 6, 0, 0, 0. Booths 1 and 2 hold 15 voters. Together with d more booths they offer 4 · (2 + d). For 15 we need d = 2. The single queue of 9 needs 4 · (1 + d) ≥ 9, so d = 2 too.

**Why this example?** It shows that a block, not just one queue, decides the walk.

### Brute force

Try d = 0, 1, 2, ... and simulate the circle. This is far too slow for 30000 changes.

### Optimal

By Hall's condition it is enough to check blocks of neighbouring queues: a block of length `L` reaches `L + d` booths. Put `b_i = a_i - c`. The condition becomes block sum of `b` ≤ `c · d`. A segment tree keeps the largest block and the smallest block; the circular largest is `max(largest, total - smallest)`. The answer is that value divided by `c`, rounded up.

## Writing The Solution

Read the input, call `shortestWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-hall-booths-shortest-wal-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: forgetting the blocks that cross from booth `n` to booth 1.

**Turn a matching condition into a maximum block sum.**
