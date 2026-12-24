## Problem

**For each pair of joints, find the fewest pipes between them when twin joints also have a bypass pipe.**

```text
Input   Output
4       3
4 7     1
2 3     2
9 2     0
6 6
```

Joint 4 goes to 2, crosses to 3, and goes down to 7. Without the bypass the route 4, 2, 1, 3, 7 would use 4 pipes.

## Understand The Problem

- The number of a joint tells its place: the joint above `i` is `i / 2`, rounded down.
- Twins are two different joints with the same joint above.
- The same start and end give `0`.

> **Note:** A bypass saves a pipe only at the top of the route, where the two sides would otherwise go up and come down again.

## Coming Up With The Solution

### Example 1: two joints in far branches

Take joints 12 and 7. 12 is larger, so it becomes 6 and we count 1. Now 7 and 6 are both under joint 3, so they are twins. One bypass pipe joins them, and the answer is 2.

**Why this example?** The twins appear only after one step, so the check must be made again after every move.

### Brute force

Build both routes to the tank as lists, find the shared part, and add the two remaining parts. Then subtract 1 if the two sides split. It is fast enough here but needs extra lists for every question.

### Optimal

A larger number is never closer to the tank than a smaller one. So halve the larger number and count 1 pipe. Before each move check whether the two joints are twins; if they are, add 1 and stop. Each question takes about 30 moves at most.

## Writing The Solution

Read the input, call `fewestPipes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pipe-joints-with-twin-bypass-run]]

The time complexity is O(q · log v) and the extra space is O(1).

Common mistake: subtracting 1 from every route. When one joint is above the other, the route never splits and no bypass helps.

**A shortcut between siblings matters only at the meeting point.**
