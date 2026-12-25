## Problem

**Pick one give-up time that gives the most fish, as early as possible.**

```text
Input         Output
5 22          3 21 7
50 4 7 3 30
```

With C = 7 the three middle fish are caught, the last at minute 21.

## Understand The Problem

- The order of spots is fixed.
- A missed spot still costs C minutes.
- Only catches up to minute T count.

> **Note:** The number of catches can fall and rise again as C grows.

## Coming Up With The Solution

### Example 1: one stubborn spot

Take T = 10 and needs 9, 3, 3. With C = 3 you lose 3 minutes, then catch at 6 and 9: two fish. With C = 9 you catch at 9 and then time runs out: one fish.

**Why this example?** Waiting patiently can cost more than it gives.

### Brute force

For each C walk through the spots. With 100000 distinct values that is 10 billion steps.

### Optimal

Only C equal to some need value matters, since a slightly larger C catches nothing new and wastes more. Go through them in rising order and add each now catchable spot to two Fenwick trees by position: count and sum. The time after p spots is `sum + C · (p − count)`, which grows with p, so one descent finds the last p within T. A second descent finds the last caught spot and its minute.

## Writing The Solution

Read the input, call `bestGiveUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-give-up-time-for-spots-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: binary searching on C. The catches do not change in one direction.

**When a cap rises, items change from "capped" to "full" only once.**
