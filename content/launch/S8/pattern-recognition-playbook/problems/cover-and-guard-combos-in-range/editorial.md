## Problem

**Count the pairs of one cover and one guard of the same model whose total is from `lo` to `hi`.**

```text
Input             Output
4 4 300 500       8
1 1 1 2
100 200 300 250
1 1 1 2
100 200 300 100
```

Model 1 gives 2, 3 and 2 combos for its three covers, and model 2 gives 1, so the answer is 8.

## Understand The Problem

- A cover and a guard can join only when their models are equal.
- Both ends of the range are allowed: a total equal to `lo` or `hi` counts.
- Every item is separate, even when two look the same.

> **Note:** The count can reach about 2.3 billion, which does not fit in a 32-bit int.

## Coming Up With The Solution

### Example 1: one model with a narrow range

Take covers 10 and 30, guards 5, 15 and 25, and the range 30 to 40. The cover 10 needs a guard from 20 to 30, so only 25 fits. The cover 30 needs a guard from 0 to 10, so only 5 fits. The answer is 2. When the cover became costlier, the block of good guards moved down.

**Why this example?** It shows that the block never moves back up, which is why two pointers are enough.

### Brute force

Try each cover with each guard and check model and total. At the largest size that is about 2.3 billion pairs, far too slow.

### Optimal

Only the same model matters, so split the guards by model and sort each group. Sort the covers by model and price. For a cover of price `x` the good guards are those from `lo - x` to `hi - x`. These two limits only go down as `x` grows, so one pointer marks the end of the block and another its start. Each moves left only. Add the size of the block for every cover. Sorting costs the most.

## Writing The Solution

Read the input, call `countCombos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cover-and-guard-combos-in-rang-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: using `>` instead of `>=` while moving the lower pointer, which throws away totals equal to `lo`.

**When pairs must share a key, group first; then the range question becomes two moving pointers.**
