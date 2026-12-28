## Problem

**Repair a training loop so that several small batches together give exactly the step of one big batch, also at the end of an epoch.**

```text
Input               Output
1                   -0.28000000
3 1 1 1 2 0.1 100   4.00000000 6.80000000
0
1 2
2 1
1 -3
```

Three rows in groups of two small batches make two steps, with the lengths 4 and 6.8. The program as found takes only the first and stops at 0.4.

## Understand The Problem

- A group may be short in two ways: fewer small batches, or a last small batch with fewer rows.
- The printed lengths are those before shortening, one for each step.

> **Note:** Lengths make a good alarm: one number for each expected step, or something was lost.

## Coming Up With The Solution

### Example 1: two pulls that cancel

Two small batches have the slopes 10 and -8, and the limit is 2. Their mean is 1, so nothing is shortened and the step uses 1. The program as found first halves 10 to 5, cuts it to 2, then adds -4 and gets -2: a step in the wrong direction.

**Why this example?** It shows that shortening early can even turn the step around.

### Brute force

Ignore the phone and cut each epoch into blocks of `size` times `every` rows. That is the right answer, but it holds a whole group in memory.

### Optimal

Keep two things while reading: the sum of the raw slopes and the number of rows. A group ends after `every` small batches **or** with the last rows of the epoch. Then divide by the rows really read, measure, shorten once, step, and clear both.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs · n · d) and the extra space is O(size · d).

Common mistake: Saving the last group but still dividing by `every`. A group with one small batch out of four then moves only a quarter of the way.

**Add up in the small loop; decide only at the end of the group.**
