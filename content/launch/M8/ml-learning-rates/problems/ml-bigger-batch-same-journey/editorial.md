## Problem

**Carry the rate and the plan of a training recipe over to a new batch size, with every count in steps.**

```text
Input                         Output
1                             0.400000000000 epoch=5 warm=13 drops=20,40 run=50
1000 10 0.1000 linear 1 2.5
50 1 100 2
2 4 8
```

Ten batches of 100 joined by twos are 5 steps an epoch. The drops after epochs 4 and 8 come at steps 20 and 40, and the rate grows by 200 / 50.

## Understand The Problem

- The rate depends on the effective batch, so joining counts.
- `keep` decides about a short batch, never about a short group.
- Each epoch is rounded alone; nothing goes over into the next.

> **Note:** The linear rule asks that one big step does the work of several small ones. It holds up to some size; the root rule is the careful choice beyond it.

## Coming Up With The Solution

### Example 1: 14 samples

Batch 4, join 3, `keep` 1. The batches are 4, 4, 4 and 2: four of them. The first three make a step and the last one another: 2 steps. A warm-up of 1.5 epochs is 3 steps, and 5 epochs are 10 steps.

**Why this example?** Both roundings happen in it, and each for its own reason.

### Brute force

Whole division, then a look at the remainder at each rounding. It is as fast, and easy to check by hand.

### Optimal

Find the batches: round up if `keep` is 1, else down. Find the steps: always round up. Then multiply drops and epochs by the steps per epoch. Use whole numbers throughout, because `samples / batch` as a float forgets one extra sample in a huge set.

## Writing The Solution

Read the input, call `move_recipe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Leaving the plan in old steps. A warm-up of 1000 steps then covers many more epochs than it should.

**Plans live in epochs, programs in steps; convert at the last moment.**
