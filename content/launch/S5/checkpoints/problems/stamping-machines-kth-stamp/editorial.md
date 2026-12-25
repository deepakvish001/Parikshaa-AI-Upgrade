## Problem

**List all stamps by time and machine number, and find the k-th one.**

```text
Input   Output
2 5     7 2
1 2 1
3 4 0
```

Machine 1 waits 2, then 3, then 4 seconds. Machine 2 always waits 4. Merging them gives 1, 3, 3, 6, 7, and the fifth belongs to machine 2.

## Understand The Problem

- The wait grows by `g` after it has been used once.
- Equal seconds are ordered by machine number.
- Values can pass 32 bits, so use a 64-bit type.

> **Note:** Each machine's own times only increase, so its stamps never come out of order.

## Coming Up With The Solution

### Example 1: a slowing machine against a steady one

Take machine 1 with a=2, d=1, g=2 and machine 2 with a=4, d=2, g=0. Machine 1 stamps at 2, 3, 6. Machine 2 stamps at 4, 6. The fourth stamp is at 6 by machine 1.

**Why this example?** The waits differ, and there is a tie at second 6 that the machine number settles.

### Brute force

For every one of the k stamps, look at all n machines for the earliest. That is 4 · 10^9 operations at the largest limits.

### Optimal

Only the next stamp of each machine can be the next one overall. Put those in a min-heap keyed by second and then machine. Pop the smallest, which is the current stamp, and push the same machine at second plus wait, then lengthen its wait by g. After k pops you have the answer.

## Writing The Solution

Read the input, call `kthStamp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stamping-machines-kth-stamp-run]]

The time complexity is O((n + k) log n) and the extra space is O(n).

Common mistake: increasing the wait before adding it, or storing time in a 32-bit integer.

**To merge many increasing lists, keep only the head of each in a heap.**
