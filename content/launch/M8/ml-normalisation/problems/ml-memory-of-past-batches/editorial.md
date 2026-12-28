## Problem

**Repair the memory of means and variances that a layer builds in training and uses afterwards.**

```text
Input               Output
1                   3.0000000 5.0000000
1 2 1 0.5 0.00001   4.5000000 0.5000000
2                   1.8856160 0.0000000
4 10
8 10
7 5
```

Half of the batch means 6 and 10 gives 3 and 5. The variance memory is half of the start 1 plus half of 8 and 0. The row 7, 5 is then 4 and 0 above the memory.

## Understand The Problem

- `m` is the share of the **new** batch; the old memory keeps `1 - m`.
- A batch counts once, whether it has 2 rows or 1000.
- The asked rows are never averaged.

> **Note:** Other libraries call the share of the old memory "momentum". The formula in the statement decides, not the name.

## Coming Up With The Solution

### Example 1: two batches with means 10 and 20

Take `m = 0.1`. The memory goes 0, then 0.1 * 10 = 1, then 0.9 * 1 + 0.1 * 20 = 2.9. The broken program goes 0, then 9, then 0.1 * 9 + 0.9 * 20 = 18.9: it has nearly forgotten the first batch.

**Why this example?** Two steps are enough to see which share sits on the old memory.

### Brute force

Write out the memory as a sum: batch `i` of `k` counts `m` times `(1 - m)` once for each later batch. It proves the answer, and shows how old batches fade.

### Optimal

The first symptom points at the divisor, since `m = 0.5` makes both shares equal: `np.var` divides by `n` unless `ddof=1` is given. The second symptom points at the shares: they are swapped in both lines. After these two repairs the last line of the program is right as it is.

## Writing The Solution

Read the input, call `remember_and_use`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(all numbers) and the extra space is O(D).

Common mistake: Repairing one mistake, testing with `m = 0.5` and stopping there.

**Test a running average with a share that is not one half, and with a batch of two rows.**
