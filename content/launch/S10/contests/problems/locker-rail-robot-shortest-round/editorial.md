## Problem

**Find the expected length of the shortest walk from the dock through every locker that holds a parcel.**

```text
Input   Output
4 10    3
8 50
13 50
10 90
1 0
```

Lockers at 8 and 13 each have a parcel with chance one half. The four cases give walks 0, 2, 3 and 7, and their average is 3.

## Understand The Problem

- Only the farthest parcel on each side matters.
- The robot goes to the nearer end first, comes back, and finishes at the other end.
- The locker at the dock and a locker with chance 0 add nothing.

> **Note:** The average is taken over all sets of parcels, so the side that is walked twice changes from set to set.

## Coming Up With The Solution

### Example 1: one locker on each side

Put the dock at 0, a locker at 4 to the right with chance one half, and one at 2 to the left, sure. Without the right parcel the walk is 2. With it the walk is 2 + 2 + 4 = 8. The average is 5.

**Why this example?** One side is certain and one is random, so you see that the side walked twice is decided after the parcels are known.

### Brute force

Try every set of lockers with parcels, find the walk, and weigh it. This is 2^n sets, which is impossible for 40000 lockers.

### Optimal

Let L and R be the farthest parcel distances. The walk is L + R + min(L, R). Cut the distances at every locker distance. In one piece, P(L reaches it) is one minus the product of the empty chances of the farther left lockers, and the same for R. Add length times a, plus length times b, plus length times a·b. Sorting all distances from large to small keeps both products ready.

## Writing The Solution

Read the input, call `expectedWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:locker-rail-robot-shortest-rou-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the smaller of E[L] and E[R]. The expected value of a minimum is not the minimum of the expected values.

**Write the cost per case first, then take the expectation term by term.**
