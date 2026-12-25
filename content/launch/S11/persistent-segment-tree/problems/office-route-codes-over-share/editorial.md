## Problem

**For each route, list every code holding more than a 1/k share of the offices.**

```text
Input           Output
7 7             1 4
4 4 9 4 9 9 2   1 4
1 1 2 2 3 3     2 4 9
4 5 2           1 9
4 6 2           1 4
4 6 3           1 9
6 7 2           0
7 4 2
5 6 2
5 7 2
```

The route from 5 to 7 has codes 9 4 4 9 2. No code has 3 of the 5 stamps, so with k = 2 the list is empty.

## Understand The Problem

- Every office on the route counts once, the turning office too.
- The share must be strictly more than `1/k`.
- At most `k - 1` codes can qualify.

> **Note:** Two questions share nothing but the tree, so each must be answered in about logarithmic time.

## Coming Up With The Solution

### Example 1: a route that turns

Office 1 has code 5, and offices 2 and 3 are its children with codes 5 and 8. The route 2 to 3 has versions of 2 and 3, minus office 1 once and minus its empty parent. That gives two 5s and one 8, and with k = 2 only 5 passes.

**Why this example?** It shows why the meeting office is removed only once.

### Brute force

Climb both ends to the meeting office and count. In a chain of 30000 offices, 15000 questions make hundreds of millions of steps.

### Optimal

Build a count tree version for every office from its parent's version by adding its code. Find the meeting office m by binary lifting. The counts on the route are version u plus version v minus version m minus version p[m]. A half of the code range can hold a qualifying code only if its count times k is more than len. So descend only into such halves. They are disjoint and each holds more than len/k stamps, so fewer than k survive on any level. The leaves reached are the answer, already in increasing order.

## Writing The Solution

Read the input, call `crowdedCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-route-codes-over-share-run]]

The time complexity is O((n + q · k) log V) and the extra space is O(n log V).

Common mistake: subtracting the meeting office's version twice.

**Prune a descent by the count, and the number of live branches stays below k.**
