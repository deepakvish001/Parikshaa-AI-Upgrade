## Problem

**Walk through the count table with given dice and write down the words until the end is picked or the row is full.**

```text
Input                                         Output
1                                             0 1 -1 -1
2 2 4                                         1 0 1 0
0 3 1
2 0 2
3 1 0
0.25000000 0.50000000 0.75000000 0.12500000
0.87500000 0.25000000 0.12500000 0.37500000
```

Step 1 goes to word 0, then word 1, then the end, so two places stay `-1`. Step 2 uses all four dice for words.

## Understand The Problem

- Row `V` is where a step starts; column `V` is where it ends.
- The fourth die of step 1 is thrown away.
- A row with sum 0 ends the step, without a die.

> **Note:** Comparing whole running counts with $u \cdot T$ avoids adding rounded shares.

## Coming Up With The Solution

### Example 1: one row, three dice

The row is `2 0 6 0`, so $T = 8$ and the running sums are `2 2 8 8`. The die 0.125 gives 1: the first sum above 1 is column 0. The die 0.25 gives 2: the sum 2 is not greater, so we go on to column 2. The die 0.875 gives 7: column 2 again.

**Why this example?** The die 0.25 falls exactly on the cut, where the rule matters.

### Brute force

For every die, add the counts of the row again from the left. It is right, but the same sums are made thousands of times.

### Optimal

Make the running sums of all rows once. Keep the current row of every open step. At place `s`, take the sums of those rows together, compare with each step's own target and find the first `True`. Steps that picked the end, or that stand in an empty row, leave the group.

## Writing The Solution

Read the input, call `roll_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L * V) and the extra space is O(n * V + V^2).

Common mistake: Using "greater or equal". Then the die 0 picks column 0 even when its count is 0, a word that never came there.

**The die is a place on a stick, and each word owns a piece as long as its count.**
