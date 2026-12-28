## Problem

**Repair the tool so that a unit counts as dead only when it is 0 for every photo of every batch.**

```text
Input    Output
1        0.33333333
1 1 2
3
1 -1 1
0 0 -5
1
2
1
-3
```

The first unit wakes for the photo 2 and the second for the photo -3. Only the third never wakes, so one third of the layer is dead.

## Understand The Problem

- An output of exactly 0 does not wake a unit.
- Each layer gets the outputs of the layer before, zeros included.
- The way the photos are cut into batches must not change the answer.

> **Note:** A unit that is truly dead gets no gradient either, so it cannot come back by itself. Units that merely rest for some photos are normal and useful.

## Coming Up With The Solution

### Example 1: two batches, two units

Unit A gives 0, 3 in batch 1 and 0, 0 in batch 2. Unit B gives only zeros. For batch 2 alone both look dead. Joined over both batches, A woke once and is cleared, so the share is 1 of 2.

**Why this example?** Unit A is quiet in one whole batch, which is what fooled the tool.

### Brute force

Send each photo alone through the layers with plain loops and cross out a unit the first time it is above 0. This is right but slow with 32 units a layer.

### Optimal

"Zero everywhere" means zero in batch 1 and zero in batch 2 and so on. So the batch results are joined with "and", and the memory starts with every unit marked as dead. The program as found joined them with "or" and began with no mark, which answers another question: was there some batch in which the unit slept?

## Writing The Solution

Read the input, call `dead_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows · all weights) and the extra space is O(all units).

Common mistake: Changing the join but not the start. "And" with a memory full of false stays false, and no unit is ever dead.

**"For all" joins with "and" and starts from true.**
