## Problem

**In a range of stations, count the pairs where the first has the largest crowd and the last the smallest.**

```text
Input         Output
6 3           6
5 3 4 2 1 6   3
1 6           1
2 5
3 4
```

Station 1 starts three easy rides, station 3 two and station 4 one. Inside `2..5` the three rides of station 1 are missing, so 3 are left.

## Understand The Problem

- Both ends must lie inside the range, and `a` must come before `b`.
- Equal crowds are allowed at both ends.

> **Note:** Only the crowds of the ride itself matter, so whether a ride is easy does not depend on the question.

## Coming Up With The Solution

### Example 1: a stack that loses its top

Take crowds 4, 2, 3, 1. At station 2, start 1 gains a ride. Station 3 has 3 people: start 2 leaves with 0 rides. Station 2 has fewer people than 3, so start 1 gains nothing. At station 4 both starts 1 and 3 gain one. The total is 3.

**Why this example?** It shows a start that leaves, one that waits, and a gain for the whole stack.

### Brute force

Test every pair. Even a loop that adds 1 to each start by itself needs about 16 billion steps when the crowds fall all the way.

### Optimal

Sweep `b`. Pop the starts with fewer people than `b`. The number of a popped start is final: write it at its station. Let `s` be the last station with fewer people than `b`. All starts after `s` gain one ride, and they are the top part of the stack. Over the depth, keep a difference array: one change adds 1 to a whole top part. A new start needs the number 0, so its difference cancels the sum below it. For `l r`, at `b = r`, add the written numbers from `l` on and the stack part from `l` on. Block sums do both in about `√n` steps.

## Writing The Solution

Read the input, call `easyRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:metro-rides-that-get-easier-run]]

The time complexity is O(n log n + q · √n) and the extra space is O(n + q).

Common mistake: leaving the old sum under a new start. It then takes over the rides of the start below.

**If only live items can change and they form a stack, a range update becomes a suffix update.**
