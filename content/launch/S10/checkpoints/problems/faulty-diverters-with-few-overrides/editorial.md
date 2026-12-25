## Problem

**Find the best time the operator can promise against diverters that may act in the worst way.**

```text
Input    Output
4 6 1    3
0110
1 2 1
2 4 2
2 3 1
3 4 1
3 1 5
1 4 20
```

With one override the path 1, 2, 4 takes 3 seconds. Without it, junction 2 may send the bag to 3 and junction 3 back to 1, again and again.

## Understand The Problem

- The override is chosen before the diverter moves.
- A loop the diverter can repeat makes the time endless.
- A faulty junction with no belt is a trap.

> **Note:** The override count is part of the state, because the same junction is worth more with more overrides.

## Coming Up With The Solution

### Example 1: a self loop

Junction 1 is faulty with a belt to itself and a belt to 2 of 5 seconds. With 0 overrides the diverter loops for ever. With 1 override the operator takes the belt to 2 at once, so the promise is 5.

**Why this example?** It shows that a faulty junction can be hopeless without an override and simple with it.

### Brute force

Recomputing every state until nothing changes can need as many rounds as there are junctions.

### Optimal

Work backwards from n with states (junction, overrides left), all n states at 0. Pop the smallest. A working junction before it gets this time plus the belt. A faulty junction can use an override: the state with one more override gets the same candidate. Without an override it needs all its belts settled, and takes the largest. Count settled belts to know when. A state never settled means no promise.

## Writing The Solution

Read the input, call `guaranteedTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:faulty-diverters-with-few-over-run]]

The time complexity is O(m · k · log(m · k)) and the extra space is O((n + m) · k).

Common mistake: giving a faulty junction its value from the first belt, or forgetting to use up the override.

**A minimum node waits for one child, a maximum node waits for all of them.**
