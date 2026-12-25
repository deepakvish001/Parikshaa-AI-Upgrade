## Problem

**Reading from slip l, find the slip where the k-th reader shows a second time.**

```text
Input             Output
8 6               3
5 2 5 2 7 5 7 2   7
1 1               4
1 3               7
2 1               -1
4 1               -1
4 3
6 1
```

From slip 2 the slips are 2 5 2 7 5 7 2, so reader 2 is the first to come twice, at slip 4.

## Understand The Problem

- Each question starts with no knowledge of earlier slips.
- A reader is counted once, at the second slip from l.
- The answer is a slip number, not a count.

> **Note:** It is not enough to mark second slips once for the whole row. The second slip from l depends on l.

## Coming Up With The Solution

### Example 1: moving the start by one

Take 1 7 1 7 1. From slip 1 the second slips are 3 and 4. From slip 2 they are 4 (reader 7) and 5 (reader 1). The mark of reader 1 moved from slip 3 to slip 5.

**Why this example?** It shows exactly which marks change when l moves left.

### Brute force

Scan from l for every question and count. That is up to 1.2 billion slip reads.

### Optimal

Fix l and put 1 on every reader's second slip from l. The answer is the position of the k-th 1. Go from l = n down to 1. When slip l is added, its reader's next slip after l becomes the second one, so add a mark there. The slip after that was marked before, so remove its mark. These are two updates, and a persistent segment tree keeps the version for every l. A question descends version l, going left when the left half holds at least k marks.

## Writing The Solution

Read the input, call `regularSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reading-room-kth-regular-slip-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: forgetting to remove the older mark.

**One version per left end turns a sweep into answers for any start.**
