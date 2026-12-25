## Problem

**Give every teacher a different slot out of two choices, paying as little extra as possible.**

```text
Input   Output
5 6     5
1 2 5
3 2 4
3 4 2
5 6 3
5 6 7
```

The chain on slots 1 to 4 is cheapest when slot 2 is empty, costing 2. The two teachers on slots 5 and 6 cost 3 at best, so the answer is 5.

## Understand The Problem

- Make each slot a point and each teacher a line between the two choices. Giving a slot means the line takes one of its ends.
- A point can be taken by only one line.
- Parts of the graph do not affect each other, so their costs add up.

> **Note:** A part with more lines than points can never work, so the answer is -1.

## Coming Up With The Solution

### Example 1: a ring that must turn

Take slots 1, 2, 3 with teachers 1 to 2 (100), 2 to 3 (100) and 3 to 1 (0). There are two ways round the ring. One way gives everyone the first choice and costs 0. The other costs 200. We take 0.

**Why this example?** A ring has no empty slot, so only two answers exist, and both must be checked.

### Brute force

Try both choices for every teacher. With 40000 teachers that is far beyond any limit.

### Optimal

Walk each part once and keep the walking tree. A line that is not in the tree is extra, and two extras mean -1. With the first point empty, every tree line takes its child end. Moving the empty place from a parent to a child changes only that one line, so each new cost takes O(1). In a tree, take the smallest cost. With one extra line `(x, y)`, either it takes `x`, so the tree has `x` empty, or it takes `y`. Compare those two.

## Writing The Solution

Read the input, call `cheapestDuty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-duty-slots-two-choices-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: keeping the total in a 32-bit number, or assuming the first point of a tree is the best one to leave empty.

**A choice between two things is an edge, and then the shape of each part tells you everything.**
