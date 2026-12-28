## Problem

**Suggest snacks door by door from a linear guess plus a bonus for what is unknown, while the ratings arrive late.**

```text
Input               Output
1                   1 2 2 1
4 2 2 0 1.00 1.00   -0.545455 1.363636
2 1 0 3             1.724138 -1.379310
2 0 3 5
2 2 1 0
0 1 3 0
```

Snack 2 looks best after its 5 at door 2 and is tipped at door 3, where it gets 0. That pulls its guess for the second number below zero, so door 4 goes back to snack 1.

## Understand The Problem

- Each snack has its own matrix and vector.
- A door without its slip leaves no trace yet, so its snack keeps its large bonus.
- The last slips still count in the printed thetas.

> **Note:** The bonus is large in directions the snack was never tested in. Many slips from similar houses do not make the robot sure about a different house.

## Coming Up With The Solution

### Example 1: one number a house, ridge 1

The inverse starts at 1. A slip with x = 2 and rating 3 arrives: u = 2 and 1 + x·u = 5, so the inverse is 1 − 4/5 = 0.2, the same as 1/(1 + 4). Then q = 6 and theta = 1.2. For a house with x = 1 the score is 1.2 + alpha·sqrt(0.2).

**Why this example?** With one number the matrix is a plain number, and the update can be checked by hand.

### Brute force

Build and solve every snack's system again at every door. With 5,000 doors and 10 snacks the sums over old slips alone make it hopeless in plain Python.

### Optimal

Hold the inverses in one (K, d, d) array. Before door t, only the slip of door t − 1 − lag is new: take `u`, subtract the outer product divided by `1 + x·u`, add to `q`, and refresh that theta. Then one product with `x` gives all widths. After the loop, let in the remaining slips.

## Writing The Solution

Read the input, call `tip_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T K d^2) and the extra space is O(K d^2).

Common mistake: Starting the inverse with `ridge` on the diagonal instead of `1 / ridge`. With ridge 1 nobody notices.

**One slip changes one snack, by one column times one row.**
