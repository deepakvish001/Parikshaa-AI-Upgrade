## Problem

**Add up the best sum without neighbouring stalls over all market days.**

```text
Input   Output
4       10
0 1
1 1
1 1
1 2
```

Stalls 2 and 3 always show 1. The four days have the scores 2, 3, 2 and 3, so the sum is 10.

## Understand The Problem

- A day is one choice of quality at every stall.
- A score is not counted twice when two choices of stalls reach it.

> **Note:** The score of one day can be a million, so it cannot be part of a state.

## Coming Up With The Solution

### Example 1: qualities 3, 1, 5

The best sums are 3, 3, 8. The gaps are 3, then `max(0, 1 - 3) = 0`, then `max(0, 5 - 0) = 5`. The gaps add up to 8, the score.

**Why this example?** It shows that one small number carries the whole inner DP.

### Brute force

List the days and solve each. With 1001 qualities at 1000 stalls the number of days has about 3000 digits.

### Optimal

Let `d` be the best sum minus the best sum without the last stall. A new quality `x` makes it `max(0, x - d)`, and the best sum grows by the same amount. So count the days for each `d`, and add `d` times its count at every stall, after multiplying the old total by the number of qualities. For one `d`, the new gaps are a pile on 0 and one block of neighbours, so a difference array handles all qualities in one step.

## Writing The Solution

Read the input, call `totalBest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cardamom-stalls-no-two-neighbo-run]]

The time complexity is O(n · Q), Q is the largest quality and the extra space is O(Q).

Common mistake: keeping both inner values as the state, which gives far too many states.

**Keep only the difference that the future can see.**
