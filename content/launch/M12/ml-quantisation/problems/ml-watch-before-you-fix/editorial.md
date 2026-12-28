## Problem

**From a few batches, choose a range in three ways, and tell the scale of each and how many later values fall outside it.**

```text
Input                             Output
1                                 -3.000000000 12.000000000 5.000000000 0.200000000
3 2 5 2 0.50 20.00                -2.000000000 7.500000000 3.166666667 0.600000000
-1.000 2.000                      -2.000000000 4.000000000 2.000000000 0.800000000
-3.000 4.000
-2.000 12.000
-2.500 1.000 6.000 8.000 13.000
```

The last batch holds a 12. All-time takes it whole, the average moves half the way to 7.5, and the percentile stays at 4.

## Understand The Problem

- The first batch starts the average; it is not mixed with zeros.
- The percentile uses all values together, not batch by batch.
- The share is counted against the widened range.

> **Note:** A small scale and a small share pull against each other. A wide range cuts nothing but has rough marks; a tight one is fine inside and cuts the ends.

## Coming Up With The Solution

### Example 1: two quiet batches and a loud one

The largest values of three batches are 2, 2 and 10, all smallest values are 0, and m = 0.9. All-time ends at 10. The average goes 2, 2, then 0.9 times 2 + 0.1 times 10 = 2.8. With 2 bits the scales are 3.33 and 0.93.

**Why this example?** One loud batch shows at once how strongly each way believes it.

### Brute force

Write the rules with lists and loops: sort the pool, walk over the batches, compare every unseen value. The work is of the same order, with a slow step each time.

### Optimal

Take the smallest and largest value along each row once. All-time needs only the ends of these two arrays, and the moving average is a short loop over the batches. Ask `np.percentile` for both places in one call. Then one shared piece of code widens, scales and counts for all three.

## Writing The Solution

Read the input, call `three_ranges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k * n * log(k * n) + u) and the extra space is O(k * n + u).

Common mistake: Swapping the weights. `m` belongs to the past; with 0.9 on the new batch the range follows every odd value.

**Decide how much you trust a value you have seen only once.**
