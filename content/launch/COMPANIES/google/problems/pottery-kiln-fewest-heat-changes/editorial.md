## Problem

**Order jobs with precedence rules so that the kiln changes heat as rarely as possible.**

```text
Input     Output
4 3       2
2 1 2 1
1 2
2 3
1 4
```

The chain of jobs 1, 2, 3 goes high, low, high, so at least 2 changes are needed. Job 4 is low and joins the middle block, so 2 is enough.

## Understand The Problem

- `heat[i]` is 1 for low and 2 for high.
- A rule `a b` puts job `a` before job `b`, not necessarily right before it.
- The first heat is free, so it is not counted.

> **Note:** A circle in the rules makes every order impossible. This must be checked even when the heats look easy.

## Coming Up With The Solution

### Example 1: two chains that want opposite starts

Take heats 1, 2, 2, 1 with rules 1 before 2 and 3 before 4. The first chain goes low then high, the second high then low. Start low: job 1, then jobs 2 and 3 are high, then job 4 is low. That is 2 changes. Starting high gives 2 changes too, so the answer is 2.

**Why this example?** Each chain alone needs 1 change, but together they need 2. The longest chain alone is not enough.

### Brute force

Try all valid orders, or all sets of finished jobs with the current heat. This grows as 2 to the power n, so only about 15 jobs can be handled.

### Optimal

Cut the order into blocks of the same heat. Fix the heat of the first block. Block heats then alternate, so the parity of a block tells its heat. A job must be in a block no earlier than each job before it, and a later block if the heats differ. So the earliest block of a job is the largest of those values over its incoming rules. These earliest blocks can all be used together, because jobs inside one block follow the rules in topological order. Run this once for each first heat and take the smaller largest block. Kahn's method gives the order and finds circles.

## Writing The Solution

Read the input, call `fewestChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pottery-kiln-fewest-heat-chang-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Fixing the first heat as low, or popping a plain queue and counting how often the heat changes.

**When you may choose the order, ask which block each node can join at the earliest.**
