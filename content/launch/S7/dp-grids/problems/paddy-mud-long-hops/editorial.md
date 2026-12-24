## Problem

**Count the ways to reach the last patch with hops of limited length.**

```text
Input   Output
2 3 2   3
.#.
...
```

He can hop right 2 and then down, or down and then right 2, or down and then twice right 1. That makes 3 ways.

## Understand The Problem

- A hop is straight right or straight down, never diagonal.
- Its length is from 1 to `jump`.
- Only the landing patch must be dry.

> **Note:** Mud does not stop a hop. It only forbids landing, so its own number of ways is zero.

## Coming Up With The Solution

### Example 1: a row with a muddy gap

Take the row `.#..` with `jump` 2. The first patch has 1 way. The muddy one has 0. The third is reached from the first by a hop of 2, so 1 way. The fourth is reached from the third and from the muddy one, so 1 way.

**Why this example?** The hop passes over mud, yet mud itself offers no way onward.

### Brute force

Follow every hop from every patch. The number of ways grows extremely fast, so a large farm can never be finished.

### Optimal

The ways of a dry patch are the sum of the ways of the `jump` patches before it in its row and the `jump` patches above it. Adding them one by one costs too much when `jump` is large. So keep one running sum for the row and one for every column. Add each new value, and subtract the value that is now more than `jump` away. Every patch then needs only a few operations.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paddy-mud-long-hops-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: clearing the running sum at a muddy patch, as if mud were a wall.

**When a cell sums a sliding range of earlier cells, keep the sum instead of adding again.**
