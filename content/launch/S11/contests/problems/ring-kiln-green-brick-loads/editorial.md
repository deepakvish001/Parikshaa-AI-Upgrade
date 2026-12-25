## Problem

**Place as many loads as possible, each in one chamber of its own stretch of the ring.**

```text
Input   Output
3 4     3
1 1 1
1 1
1 1
3 1
2 2
```

Loads 1 and 2 share chamber 1, so only one of them fits. Loads 3 and 4 take chambers 3 and 2, giving 3 loads.

## Understand The Problem

- A stretch goes only forward, and may pass from chamber n to chamber 1.
- `cap[i]` limits how many loads chamber `i` can take.
- A chamber with capacity 0 helps no load.

> **Note:** On a straight line the best rule is to fill each position with the waiting load that ends soonest.

## Coming Up With The Solution

### Example 1: four chambers with a stretch across the end

Take 4 chambers with capacities 1, 0, 0, 1 and two loads with stretch 4 to 1. The first lap sees both at chamber 4 and places one of them. The other keeps waiting and gets chamber 1 at the start of the second lap. In the second lap chamber 4 takes a new load too, so both loads of a round are placed: the answer is 2.

**Why this example?** A walk that starts at chamber 1 and stops at chamber n would never give chamber 1 to these loads.

### Brute force

Make one place for every unit of capacity and run augmenting paths from each load. With 40000 loads this is far too slow.

### Optimal

Imagine the same round repeated again and again. It becomes a straight line, where walking forward and taking the load that ends soonest is best. No stretch is longer than one lap, so after one warm-up lap the waiting loads already look the same as in every later lap. Walk 2n steps, push the last usable step of each new load into a min-heap, drop expired ones, serve up to `cap[i]`, and count only steps from n on.

## Writing The Solution

Read the input, call `maxLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-kiln-green-brick-loads-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: cutting the ring at chamber 1, which loses the loads that cross the end.

**For a circle, warm up with one lap and then count the next.**
