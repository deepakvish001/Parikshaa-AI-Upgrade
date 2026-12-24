## Problem

**After keeping only codes from lo to hi, report the count, the top and the levels.**

```text
Input    Output
6        4 50 3
50 2 3
30 4 5
80 6 0
20 0 0
40 0 0
70 0 0
25 75
```

50, 30, 40 and 70 are kept. 50 has no kept code above it, and the chain 50, 30, 40 has three levels.

## Understand The Problem

- Both ends of the range are kept.
- Dropped codes do not count as levels.
- An empty result is `0 -1 0`.

> **Note:** The kept codes keep their above and below relations, so levels can be counted without moving anything.

## Coming Up With The Solution

### Example 1: a gap in the chain

A chain 10, 90, 20 with range 15 to 95. 10 goes. 90 has no kept code above, so it is the top. 20 has one, so level 2. The answer is 2 90 2.

**Why this example?** The top of the new tree is not the old top.

### Brute force

Insert the kept codes into an empty tree one by one. A long line costs about 450 million steps.

### Optimal

Visit all nodes with a stack, carrying the number of kept codes above. When a node is inside the range, count it; if that number is 0 it is the top; its level is the number plus 1.

## Writing The Solution

Read the input, call `cleanUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stationery-code-tree-after-cle-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: passing down the old depth, which counts removed codes as levels.

**A removed node passes its count down unchanged.**
