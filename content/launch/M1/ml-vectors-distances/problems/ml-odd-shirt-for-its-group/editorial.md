## Problem

**Work out how odd every shirt is for its own size, and find the oddest one.**

```text
Input         Output
1             1
3 1 2         4.242641 7.348469 5.656854
40.0 60.0
2.00 -1.00
-1.00 2.00
0 43.0 63.0
0 43.0 57.0
0 40.0 64.0
```

Shirts 0 and 1 have gaps (3, 3) and (3, -3). The table lowers the first to the root of 18 and lifts the second to the root of 54, so row 1 is the answer.

## Understand The Problem

- Each shirt is compared with the centre of its own size only.
- The numbers off the diagonal say which measures move together.
- The table is ready to use; there is nothing to invert.

> **Note:** The name of this measure is the Mahalanobis distance. It finds strange payments, broken sensors and wrong labels in the same way.

## Coming Up With The Solution

### Example 1: one shirt with two measures

The gap is (1, 2) and the table has rows (2, -1) and (-1, 1). The gap times the table is (0, 1). Its dot product with (1, 2) is 2, so the oddness is 1.414.

**Why this example?** The plain distance would be 2.236, so the table clearly changes the answer.

### Brute force

Add up all d times d products for every shirt. It is right, but plain Python does every one of the 4 million products by itself.

### Optimal

`centres[size]` gives each shirt its centre. Multiply all gaps by the table at once; the result has the same shape as the gaps. Now row r is needed only with row r, so multiply place by place, add along the rows and take the root.

## Writing The Solution

Read the input, call `odd_shirt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2) and the extra space is O(n · d).

Common mistake: Writing `z @ m @ z.T` and reading its diagonal. That works out every shirt against every other shirt, 400 million numbers for 20,000 useful ones.

**When only the diagonal is wanted, multiply place by place and add the rows.**
