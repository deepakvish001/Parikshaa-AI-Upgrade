## Problem

**Count the lines of `a` coins and `b` notes in which the pouch never goes below 0 or above `d`.**

```text
Input     Output
3 3 0 1   1
```

With room for one coin and none at the start, the line must be coin, note, coin, note, coin, note. There is just one.

## Understand The Problem

- The pouch count goes from `c` up or down by one with each passenger.
- It ends at `c + a - b`. If that is outside `0..d`, no order works.
- Passengers of the same kind are not told apart.

> **Note:** Without any wall there are `C(a+b, a)` orders.

## Coming Up With The Solution

### Example 1: a tiny pouch

Take 2 coin payers, 2 note payers, room for 1 coin and 1 coin at the start. The line must begin with a note and then alternate: note, coin, note, coin. The answer is 1. The formula gives C(4,2) from the class of a, minus C(4,0) and C(4,3) from the mirror class: 6 - 1 - 4 = 1.

**Why this example?** Both walls are touched by many of the 6 orders, so the signs matter.

### Brute force

A table over how many coin payers and note payers have passed. It has about a times b cells, 250 billion at the largest.

### Optimal

Draw the pouch count as a path. A bad path touches -1 or d+1. Mirror it at the first touch and count all paths to the mirrored end. Paths that touch both walls are removed twice, so mirror again and add them back, and so on. The mirrored ends repeat every d+2 in the number of up steps. So add `C(n, j)` for every j that leaves the same remainder as a, and subtract it for every j that leaves the remainder of b-c-1.

## Writing The Solution

Read the input, call `countQueues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bus-conductor-coin-pouch-run]]

The time complexity is O(a + b) and the extra space is O(a + b).

Common mistake: using only one mirror at each wall, or a repeat length of d+1.

**Two walls mean mirrors that repeat, and a sum with a step of d+2.**
