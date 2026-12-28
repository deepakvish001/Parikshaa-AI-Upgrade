## Problem

**Repair a training loop so that every step of an epoch uses the rate the plan gives to that epoch.**

```text
Input             Output
1                 8.00000000
2 1 1 2           0.50000000 0.50000000 0.25000000 0.25000000
0.5000 0 1 0.50
0.00
1.00 8.00
1.00 8.00
```

Two batches an epoch and a cut by half after each epoch give the rates 0.5, 0.5, 0.25, 0.25. The first step already lands on 8.

## Understand The Problem

- `rate()` belongs to the epoch the schedule stands at, and it starts at epoch 0.
- `warm` and `every` are counted in epochs, never in batches.
- The list of rates holds one number for each step, so its length is epochs times batches.

> **Note:** With one batch in an epoch the found program is just one epoch ahead, which is easy to miss.

## Coming Up With The Solution

### Example 1: 100 batches an epoch, a cut by half every epoch

The found loop reaches the rate of epoch 20 after 20 batches. That is base divided by about a million, before even one epoch is over.

**Why this example?** It shows why more epochs do not help: the rate is already almost 0.

### Brute force

Take each epoch's rate from the formula and do the batches with plain loops. It is right but slow for many days.

### Optimal

Call `rate()` at the start of the epoch, make all its steps with that number, and call `step()` once after its last batch.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs · n · d) and the extra space is O(n · d).

Common mistake: Moving the call out of the batch loop but to the top of the epoch. The rate of epoch 0 is still lost.

**First the steps, then the schedule, and in the unit it was planned in.**
