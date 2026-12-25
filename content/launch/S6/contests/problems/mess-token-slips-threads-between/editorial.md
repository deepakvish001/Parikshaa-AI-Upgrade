## Problem

**Pin numbers by the left-and-right rule, then give the number of threads between two slips.**

```text
Input               Output
6 4                 2
50 30 70 20 40 60   4
20 40               0
20 60               1
70 70
30 50
```

From 20 to 40 the way is 20, 30, 40, so 2 threads. From 20 to 60 it passes through the top slip 50 and has 4 threads.

## Understand The Problem

- The board is a binary search tree built in the order of arrival, without any balancing.
- Sorted arrivals give one line of `n` slips.
- The distance is depth of `a` plus depth of `b` minus twice the depth of their meeting slip.

> **Note:** The only hard part at first sight is building the tree, not asking it.

## Coming Up With The Solution

### Example 1: who is above the newcomer

Slips 40, 10, 80 are pinned and 25 arrives. Its next smaller number is 10 and next larger is 40. The later of the two is 10, so 25 hangs from 10, on its right side.

**Why this example?** Both neighbours in value are possible parents. Only the arrival time tells which one has the free place.

### Brute force

Walk down from the top for every new slip and for every question. With sorted arrivals that is about n²/2, near two billion steps.

### Optimal

When a slip arrives, its two neighbours in value are on one way from the top, and the deeper one, pinned later, has the free side. So the parent is the later of the two neighbours. To find them, put all slips in a linked list sorted by value. Remove slips from the last arrival to the first: at the moment of removal, the two list neighbours are exactly the ones that were there on arrival. Parents now come before children, so depths take one pass. Binary lifting gives the meeting slip of each question in about 16 steps.

## Writing The Solution

Read the input, call `threadSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-token-slips-threads-betwe-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: climbing from the two slips one thread at a time. It is correct, and far too slow on a long line.

**Build a search tree from its neighbours, not by walking down.**
