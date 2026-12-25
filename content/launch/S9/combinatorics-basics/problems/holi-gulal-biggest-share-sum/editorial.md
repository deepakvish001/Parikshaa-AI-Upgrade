## Problem

**Add the largest share over all sharings of the packets.**

```text
Input   Output
3 4     40
```

With 3 packets and 4 groups there are 4 sharings with top share 3, 12 with top share 2 and 4 with top share 1, which gives 40.

## Understand The Problem

- The groups are different, so (2,1,0,0) and (1,2,0,0) are two sharings.
- Every packet is given out.
- The top share is counted once even if several groups have it.

> **Note:** With 1 group the answer is simply `n`.

## Coming Up With The Solution

### Example 1: two packets in two groups

The sharings are (2,0), (1,1) and (0,2) with top shares 2, 1, 2, so 5. By v: for v = 1 all 3 sharings have a share of at least 1. For v = 2 two sharings do. 3 + 2 = 5.

**Why this example?** It shows that summing the tail counts gives the same total.

### Brute force

List every sharing and take its largest number. The count of sharings grows exponentially.

### Optimal

A top share `t` adds 1 for every `v` from 1 to `t`. So the answer is the sum over `v` of the number of sharings where some group has at least `v`. Choose `j` groups, give each `v` packets, and share the `n - j·v` left freely: `C(n - j·v + k - 1, k - 1)` ways. Inclusion-exclusion adds these for odd `j` and subtracts for even `j`. Only `j` up to `min(k, n/v)` matter, so the total work is the harmonic sum.

## Writing The Solution

Read the input, call `biggestSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:holi-gulal-biggest-share-sum-run]]

The time complexity is O(n log n + k) and the extra space is O(n + k).

Common mistake: counting only one chosen group, which counts a sharing again for every group with at least `v`.

**A maximum is a sum of yes or no questions, one per value.**
