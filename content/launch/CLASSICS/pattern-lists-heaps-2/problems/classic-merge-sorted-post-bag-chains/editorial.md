## Problem

**Join `k` sorted chains into one sorted chain by changing links.**

```text
Input             Output
4                 110001 302001 400001 560001 700001
2 110001 560001
1 400001
0
2 302001 700001
```

The fronts are 110001, 400001 and 302001. 110001 is taken and 560001 becomes the front of that chain. Then 302001, 400001, 560001 and 700001 follow.

## Understand The Problem

- Each chain is given by its first node, and an empty chain by no node.
- Only the `next` links change; the parcels are the same nodes.
- Equal PIN codes must all stay.

> **Note:** A node that is linked still points into its own chain. The next link you make, or the empty end of a chain, fixes it.

## Coming Up With The Solution

### Example 1: three short chains

Take chains 4 then 9, just 6, and 5 then 7. The fronts are 4, 6 and 5. Take 4, and 9 comes in. Then 5, and 7 comes in. Then 6, 7 and 9. The result is 4, 5, 6, 7, 9.

**Why this example?** It shows that the front of one chain can wait for a long time while others give several parcels.

### Brute force

Copy every PIN code to an array and sort it, in O(N log N). It prints the right line but does not use the sorted chains and needs O(N) extra space.

### Optimal

The next parcel is the smallest of the front nodes. Keep those fronts in a min-heap, pop one, link it to the tail, and push its next node. The heap never holds more than k nodes, so the time is O(N log k). An interviewer may ask for no heap: merge the chains in pairs, round by round, which has the same time and uses O(1) extra space.

## Writing The Solution

Read the input, call `mergeBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-merge-sorted-post-bag-run]]

The time complexity is O(N log k) and the extra space is O(k).

Common mistake: joining chains one after another into a growing result, which can take N times k steps.

**To merge many sorted lists, keep only their fronts in a heap.**
