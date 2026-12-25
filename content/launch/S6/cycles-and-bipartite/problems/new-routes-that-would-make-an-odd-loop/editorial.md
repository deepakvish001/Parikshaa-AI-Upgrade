## Problem

**Count the missing routes that would create a loop of odd length, or report that one exists already.**

```text
Input   Output
6 4     2
1 2
2 3
3 4
5 6
```

In the line 1-2-3-4 the colours alternate. The pairs 1-3 and 2-4 share a colour. In the zone 5-6 the two hubs differ. So the count is 2.

## Understand The Problem

- A route between two different zones closes no loop.
- Inside a zone without a bad loop, colours say whether the distance is even or odd.
- The count of pairs can reach about 2.4 × 10^9, which is more than a 32-bit integer holds.

> **Note:** No existing route joins two hubs of one colour, so none of those pairs is already taken.

## Coming Up With The Solution

### Example 1: a star with four leaves

Take hub 1 joined to hubs 2, 3, 4 and 5. Hub 1 gets one colour and the four leaves the other. The leaves make 4 × 3 / 2 = 6 pairs, and hub 1 makes none. Any route between two leaves closes a triangle with hub 1.

**Why this example?** One colour is large, so the pair count grows with the square of its size.

### Brute force

Add each missing route and check the two colours again. There are about n² / 2 pairs, and each check costs a full walk.

### Optimal

Colour each zone with two colours. If some route joins equal colours, a bad loop exists and the answer is `-1`. Two hubs of the same colour in one zone are an even number of steps apart, so a direct route between them closes an odd loop. Two hubs of different colours are safe. So add `x(x-1)/2 + y(y-1)/2` for every zone, in a 64-bit number.

## Writing The Solution

Read the input, call `badNewRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-routes-that-would-make-an-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding colour counts over all zones before making pairs. Hubs of different zones never make a loop.

**An odd loop appears when you join two nodes of one colour in the same component.**
