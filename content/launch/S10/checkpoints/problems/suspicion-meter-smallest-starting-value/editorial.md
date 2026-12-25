## Problem

**For a range of bags, find the smallest start value that ends at g or more.**

```text
Input      Output
4 5 10     4
4 -7 5 8   0
2 1 3 6    -1
2 1 4 10   0
2 2 2 4
1 2 -1
2 1 3 6
```

Bags 4, −7, 5 on a dial of 10 turn any start up to 3 into 5. A start of 4 gives 8, 1, 6. So the smallest start for 6 is 4.

## Understand The Problem

- The dial cuts after every single bag, not only at the end.
- The end value never gets smaller when the start gets larger.
- `-1` means even a start of `H` fails.

> **Note:** Because of the cutting, the sum of the scores alone tells nothing.

## Coming Up With The Solution

### Example 1: two bags

Take H = 10 and scores 6 and −8. The first is min(10, s + 6), the second max(0, v − 8). Together the start s ends at min(2, max(0, s − 2)). So a target of 2 needs s = 4, and a target of 3 is impossible.

**Why this example?** Both ends of the dial matter here, and the pair still has the simple shape.

### Brute force

Binary search the start and replay the range: about 16 times 20000 steps per question, far too slow for 20000 questions.

### Optimal

One bag is "add d, clamp to 0 and H". Apply block A, then block B: the adds sum up, and the floor and ceiling of A move by the add of B and are clamped by B. The result has the same shape. A segment tree joins blocks in left to right order, with point updates. For the range block: if g is above the ceiling print -1, if g is at most the floor print 0, else print max(0, g − add).

## Writing The Solution

Read the input, call `smallestStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:suspicion-meter-smallest-start-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: joining the right side nodes in the wrong order. These blocks do not commute.

**If two steps of a kind join into one step of the same kind, a segment tree can hold them.**
