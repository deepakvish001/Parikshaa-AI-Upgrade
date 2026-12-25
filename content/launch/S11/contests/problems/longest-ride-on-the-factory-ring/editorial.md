## Problem

**After each move of a start bay, find the smallest ride limit that gives every nozzle its own bay.**

```text
Input   Output
4 3 2   2
1 1 2   1
3 1
1 3
```

With all three nozzles at bay 1, they can only use bays 1 to 1 + K, so K must be 2.

## Understand The Problem

- A nozzle may use the bays from its start up to K steps clockwise.
- This is a matching of nozzles to bays.
- There are never more nozzles than bays.

> **Note:** A matching exists exactly when every group of nozzles reaches at least as many bays as its size.

## Coming Up With The Solution

### Example 1: a crowd across the join

Take 6 bays with starts 6, 6, 1, 1. The arc made of bays 6 and 1 holds 4 nozzles on 2 bays. So K is at least 2, and 2 works: bays 6, 1, 2 and 3.

**Why this example?** It shows that the arc may pass the end of the ring.

### Brute force

Try every K and run a bipartite matching, after every change. That is far beyond the limit.

### Optimal

By Hall's theorem it is enough to check nozzles that start on one arc, because separate reachable stretches do not share bays. An arc of L start bays with c nozzles reaches L + K bays, so K is at least c − L. Put count − 1 on every bay; the answer is the largest circular arc sum, or 0. As the total is not positive, this equals the larger of the best straight arc and best prefix plus best suffix. A segment tree keeps these four values, and each change updates two leaves.

## Writing The Solution

Read the input, call `longestRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-ride-on-the-factory-ri-run]]

The time complexity is O(m + q log m) and the extra space is O(m).

Common mistake: Looking only at straight arcs, or only at the busiest bay.

**A matching onto consecutive slots often turns into a maximum subarray.**
