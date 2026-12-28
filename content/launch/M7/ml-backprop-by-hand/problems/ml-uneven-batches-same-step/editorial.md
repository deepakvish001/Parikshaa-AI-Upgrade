## Problem

**Repair a program that builds the gradient of a whole batch from pieces, so that the cut does not matter and rows without a label do not count.**

```text
Input           Output
1               0.743147
4 1 1 2 2 0.1   0.100000
3 1             0.000000
1               0.166667 -0.166667
2               -0.166667 0.166667
9
4
1
0
0 0
0 0
0 0 -1 1
```

Three trays have a label, so every sum is divided by 3. The broken program takes the mean of each piece first, and the lone tray of the second piece then weighs as much as the two of the first.

## Understand The Problem

- `sizes` describes the work, not the loss.
- The mean is over labelled trays of the whole batch, not over all trays.
- The penalty does not depend on the trays at all.

> **Note:** This way of working is called gradient accumulation. It gives the step of a big batch on a small machine.

## Coming Up With The Solution

### Example 1: two pieces of one-number gradients

The first piece has the row gradients 2, 4 and 6, the second only 12. The sum is 24 and the count 4, so the mean is 6. The means of the pieces are 4 and 12, and their mean is 8: wrong, because the lone row got three times its weight.

**Why this example?** With equal pieces both ways agree, which is why the fault hides on most days.

### Brute force

Ignore the pieces and go through the labelled rows one by one with loops. It is right but slow, and it shows what the answer must be.

### Optimal

Three faults hide here. First, the mean is taken inside each piece: add sums, count the labelled rows and divide once at the end. Second, `-1` as an index means the last class, so an ignored row still sends a gradient back: set its row to 0. Third, the penalty was added in every piece; after the first repair it must be added once, after the division.

## Writing The Solution

Read the input, call `step_gradient`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · h · (d + k)) and the extra space is O(largest piece · (d + h + k) + d · h + h · k).

Common mistake: Repairing the division and leaving the penalty inside the loop. The number of pieces then changes the answer.

**Sum in the pieces, divide once at the end.**
