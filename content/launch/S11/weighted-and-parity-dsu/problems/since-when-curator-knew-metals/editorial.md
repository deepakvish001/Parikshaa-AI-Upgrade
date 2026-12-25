## Problem

**For each question, say from which diary line the relation of two coins was fixed, and what it is.**

```text
Input     Output
4 9       unknown
1 1 2 1   4 different
2 1 3     1 different
1 3 4 0   3 same
1 2 3 0   4 different
2 1 4
1 1 3 0
2 1 2
2 3 4
2 1 3
```

Line 1 links coins 1 and 2, and line 3 links coins 3 and 4. Line 4 joins these two groups, so coins 1 and 4 are known from line 4 on.

## Understand The Problem

- Two coins have a known relation exactly when accepted results connect them.
- Once known, a relation never changes, so the first time is well defined.
- The number to print counts every diary line, questions too.

> **Note:** An ignored result would have closed a cycle with an odd number of "different", so it adds nothing.

## Coming Up With The Solution

### Example 1: two pairs joined late

Line 1 says 5 and 6 differ, line 2 says 7 and 8 differ, line 3 says 6 and 8 are the same. Coins 5 and 7 are known from line 3, and they are the same, because two differences cancel. Coins 5 and 6 are still known from line 1.

**Why this example?** The pair 5, 6 shows that the time of the latest join in the group is not the answer.

### Brute force

For every question rebuild the graph line by line and search after each step. That is far above a billion steps.

### Optimal

Keep a parity union-find with union by size and no path compression. When two roots are joined, the lower root stores its parity and the line number. The tree then has height at most about 16, and line numbers only increase going up. For a question, keep moving whichever of the two coins has the smaller number on its edge. When they meet, the last number used is the first line at which they were connected, and the parities met on the way give same or different. If the coin to move is a root, the two are not connected.

## Writing The Solution

Read the input, call `sinceWhen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:since-when-curator-knew-metals-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: Using path compression out of habit. It gives the right relation but destroys the times.

**A union-find tree without compression is a record of history: the largest stamp on the path is the moment of connection.**
