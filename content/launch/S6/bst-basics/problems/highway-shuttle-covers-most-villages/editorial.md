## Problem

**Find the stretch of length d holding the most villages and its first village.**

```text
Input    Output
6        4 5
11 2 3
5 4 5
12 0 6
2 0 0
9 0 0
20 0 0
7
```

In order the milestones are 2, 5, 9, 11, 12, 20. The group 5 to 12 spans 7 and holds four villages.

## Understand The Problem

- Both ends of the stretch count.
- On a tie the smaller first milestone wins.
- A stretch can be taken to start at a village.

> **Note:** The tree already holds the villages in order, so there is nothing to sort.

## Coming Up With The Solution

### Example 1: two groups

Milestones 1, 2, 3, 8, 9 and d = 2. The window grows to 1, 2, 3, three villages. At 8 the start jumps to 8. The group 8, 9 is smaller, so the answer is 3 1.

**Why this example?** The left end moves several steps at once.

### Brute force

Start at each village and count all villages inside. With 30000 villages that is about 900 million checks.

### Optimal

Read the tree inorder. Keep a start index. For each end, advance the start while the two differ by more than d. Update the best only when the window is strictly larger, which keeps the earliest one on ties.

## Writing The Solution

Read the input, call `bestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:highway-shuttle-covers-most-vi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: resetting the start to the end instead of moving it step by step.

**Sorted data and a window need only one pass.**
