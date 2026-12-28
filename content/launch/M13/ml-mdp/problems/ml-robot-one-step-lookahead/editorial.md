## Problem

**For each spot and lane, average the trip's points plus the discounted worth of the landing spot.**

```text
Input                  Output
1                      4.000000 5.500000
3 2 0.5000             8.000000 1.250000
0 0 1                  0.000000 0.000000
4.00 10.00 0.00
0.0000 1.0000 0.0000
0.5000 0.5000 0.0000
0.0000 0.0000 1.0000
0.2500 0.7500 0.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
0 -1 0
2 2 0
0 0 8
-3 -3 0
0 0 0
0 0 0
```

Lane 0 of spot 0 always reaches spot 1, which is worth 10 there and 5 now; the trip costs 1, so 4 is left.

## Understand The Problem

- The reward depends on where the robot lands, so it belongs inside the average.
- A home spot is worth 0 as a landing spot, but the trip that reaches it still pays.
- The row of a home spot is 0 because the robot makes no choice there.

> **Note:** `Q` is the table a robot really acts on: it picks the lane with the largest entry of its row. `V` alone does not tell it which lane to take.

## Coming Up With The Solution

### Example 1: a lane with a crowd

A lane lands at the stage with chance 0.8 (reward 5, worth 10) and in the crowd with 0.2 (reward -10, worth 0). With discount 0.5: 0.8 × (5 + 5) + 0.2 × (-10 + 0) = 8 - 2 = 6.

**Why this example?** The likely landing alone would say 10; the rare bump takes 4 points off.

### Brute force

Three loops over spot, lane and landing spot. The number of steps is the same, but each one runs in slow Python.

### Optimal

Make a copy of `V` with 0 at home spots. `R` has the landing spot on its last axis, so the discounted copy adds to it by broadcasting. Multiply by `P`, which has the same shape, and sum over the last axis. What is left has one number for each spot and lane. Then set the home rows to 0.

## Writing The Solution

Read the input, call `look_ahead`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * A * S) and the extra space is O(S * A * S).

Common mistake: Writing 0 into `V` itself. The caller still needs its table, and the next call would see a changed one.

**Average the reward plus the discounted worth over the landing spots, and let nothing be earned after home.**
