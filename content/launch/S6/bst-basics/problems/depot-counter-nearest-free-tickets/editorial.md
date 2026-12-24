## Problem

**For each x give the nearest ticket not above it and the nearest not below it.**

```text
Input     Output
5         20 30
40 2 3    60 60
20 4 5    -1 10
60 0 0
10 0 0
30 0 0
3
25 60 5
```

For 25 the walk is 40, 20, 30: 40 is the first upper one, 20 the lower one, and 30 is a better upper one.

## Understand The Problem

- An equal ticket answers both sides.
- A side with no ticket gives `-1`.
- Tickets are never removed.

> **Note:** Every step down brings the numbers closer to x, so a newer note is always better.

## Coming Up With The Solution

### Example 1: a number between two levels

Take 10 with 5 and 15 below, and ask 12. At 10: it is smaller, low is 10, go right. At 15: it is larger, high is 15, go left. No node is there. Answer `10 15`.

**Why this example?** The two answers come from two different levels.

### Brute force

For each passenger read all tickets and keep the best smaller and larger. That is n times q work.

### Optimal

Start at the top with both answers -1. If the ticket equals x, answer x twice. If it is smaller, it becomes the lower answer and only the right side can hold a closer one. If larger, it becomes the upper answer and you go left.

## Writing The Solution

Read the input, call `nearTickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-counter-nearest-free-tic-run]]

The time complexity is O(q · h), h is the height of the tree and the extra space is O(1) beyond the tree.

Common mistake: forgetting the equal case, or keeping the first candidate instead of the latest.

**The last turn right gives the floor, the last turn left gives the ceil.**
