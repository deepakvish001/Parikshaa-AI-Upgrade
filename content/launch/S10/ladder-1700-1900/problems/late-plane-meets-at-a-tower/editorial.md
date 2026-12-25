## Problem

**For two planes, one of which starts late, find the first minute they are at the same tower.**

```text
Input         Output
6 4           3
2 3 4 5 3 3   -1
1 4 5         2
1 4 1         1
1 6 1
6 2 0
```

In the first question plane A visits 1, 2, 3, 4 and is at tower 4 at minute 3, before B has left.

## Understand The Problem

- While `t ≤ w`, plane B does not move.
- After `w`, both move one step each minute, so once they share a tower they stay together.
- Every tower leads into exactly one loop.

> **Note:** A wait can be up to a billion minutes, so no plane may be moved step by step.

## Coming Up With The Solution

### Example 1: a three tower loop

Towers 1, 2, 3 form a loop. Ask a = 1, b = 3, w = 1. A goes 1 to 2 at minute 1 and reaches 3 at minute 2. B is at 3 only until minute 1, then moves to 1 at minute 2. They are always one step apart, so the answer is -1.

**Why this example?** It shows that being on the same loop does not mean that the planes meet.

### Brute force

Move both planes one minute at a time. A chain of 30000 towers and 30000 questions gives billions of steps.

### Optimal

Mark for each tower its loop, its distance to the loop, and for loop towers their position. First find the first time A reaches `b`: for a tail tower check the jump, for a loop tower add the distance to the loop and the steps around it. If that time is at most `w`, it is the answer. Otherwise jump A by `w`. The two meet later only if, after n more steps, they are at the same tower. If they do, lift both by powers of two while their towers differ, then add one.

## Writing The Solution

Read the input, call `meetingMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:late-plane-meets-at-a-tower-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: forgetting that A can reach B while B still waits.

**Once two walkers can only stay together, binary lifting finds the first time.**
