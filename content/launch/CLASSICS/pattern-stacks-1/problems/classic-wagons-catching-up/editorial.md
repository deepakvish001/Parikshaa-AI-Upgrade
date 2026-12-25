## Problem

**Find when each wagon first reaches the one ahead of it.**

```text
Input   Output
4       1.000000 2.500000 -1 -1
1 6
3 4
8 2
10 3
```

The first wagon gains on the second and meets it after 1 second. The second meets the third after 2.5 seconds. The third is slower than the fourth, and the fourth is in front.

## Understand The Problem

- Only wagons ahead can change what a wagon does.
- A coupled group moves like its front wagon.
- The answer of a wagon is the time it first touches its neighbour, wherever the group is by then.

> **Note:** Positions are already sorted from back to front, so no sorting is needed.

## Coming Up With The Solution

### Example 1: a neighbour that slows down

Take wagons at 1, 10, 12 with speeds 5, 9, 1. The middle wagon meets the front one after 0.25 seconds. The back wagon can reach the middle one only after that, so it really chases the front one: (12 - 1) / 4 = 2.75 seconds.

**Why this example?** The back wagon is slower than its neighbour at the start, yet it still reaches it.

### Brute force

Find the earliest coupling among neighbouring groups, merge, and repeat. That is n rounds of n checks, about 10^9 steps in the worst case.

### Optimal

Process wagons from the front. Keep a stack of wagons that can still be hit. For the new wagon, pop the top while it is not slower, or while the meeting time is not earlier than the top's own coupling time, because by then it has become part of what is ahead. The first top that survives gives the answer. Each wagon is popped at most once.

## Writing The Solution

Read the input, call `couplingTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-wagons-catching-up-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the next wagon, or ignoring that it may already have coupled.

**A wagon that merges before you arrive is invisible to you.**
