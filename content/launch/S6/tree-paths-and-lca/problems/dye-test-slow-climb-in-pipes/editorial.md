## Problem

**Find the minute when the last joint gets the dye.**

```text
Input            Output
7                8
1 2 3 4 5 -1 6
4 3
```

In sample 1 the dye needs 3 minutes for each climb. It reaches joint 2 at 3 and the pump at 6. Joint 5 is wet at 4. Going down from the pump takes 1 per pipe, so joint 6 is wet at 8.

## Understand The Problem

- Each pipe joins a joint and its parent.
- The direction of travel decides the cost, not the pipe.
- The answer is the largest arrival minute, not the longest way in pipes.

> **Note:** The joint with the most pipes in between need not be the last one. A short way with many climbs can take longer.

## Coming Up With The Solution

### Example 1: climb against descent

Take `1 2 3 4 5`, s = 5, u = 10. The dye climbs to 2 at minute 10, goes down to 4 at minute 11, climbs to 1 at minute 20 and goes down to 3 at minute 21. The answer is 21.

**Why this example?** Both kinds of steps appear, and they are mixed along the way to joint 3.

### Brute force

For every joint, list what lies above it and above `s`, and count climbs and descents. That repeats long lists, about 10^8 steps on a line of 10^4 joints.

### Optimal

Note the parent of every joint and join both directions. Start at `s` with minute 0 and visit neighbours that have no minute yet. A move to the parent adds `u`, a move to a child adds 1. A tree has only one way to each joint, so the first time you reach it is the right time. Take the largest.

## Writing The Solution

Read the input, call `lastDye`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dye-test-slow-climb-in-pipes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting pipes first and multiplying at the end. The cost must be added step by step.

**In a tree there is one way to each node, so weights can be added during one walk.**
