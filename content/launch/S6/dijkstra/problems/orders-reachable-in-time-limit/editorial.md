## Problem

**Count the orders whose fastest route from point 1 takes at most T minutes.**

```text
Input      Output
4 5 4 10   3
1 2 4
2 3 3
1 3 9
3 4 5
4 1 1
2 3 4 3
```

Point 3 is reached at minute 7 through point 2, not at minute 9 directly. Points 2 and 3 are in time, and point 4 at minute 12 is not.

## Understand The Problem

- A lane `u v` can be driven only from `u` to `v`.
- Each order has its own rider, so orders do not affect each other.
- An order at point 1 takes 0 minutes and is always in time.

> **Note:** `T` can be 0. Then only orders at the kitchen count.

## Coming Up With The Solution

### Example 1: a lane that points the wrong way

Take 3 points with lanes 1 to 2 (6 minutes) and 3 to 2 (1 minute), T equal to 8, and orders at 2 and 3. Point 2 is reached at minute 6. Point 3 has no lane coming into it, so it is never reached. The answer is 1.

**Why this example?** It catches a program that treats lanes as two-way, which would reach point 3 at minute 7.

### Brute force

Go over every lane again and again until no time improves. With a long chain of points this needs thousands of rounds.

### Optimal

All riders start at the same place, so one search serves every order. Build the lists of outgoing lanes only. Take the nearest point from a min-heap, improve its neighbours, and skip old heap entries. Then count the orders with a known time of at most T.

## Writing The Solution

Read the input, call `ordersInTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:orders-reachable-in-time-limit-run]]

The time complexity is O((n + m) log m + k) and the extra space is O(n + m).

Common mistake: adding the reverse lane, or counting an unreached point because its stored time is -1.

**One start and many targets need one search, not one for each target.**
