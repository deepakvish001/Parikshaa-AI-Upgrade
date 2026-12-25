## Problem

**Match drivers to actors so that the sum of the k longest drives is as small as possible.**

```text
Input   Output
3 2     10
4 9 9
9 6 9
9 9 2
```

The plan with drives 4, 6 and 2 pays 6 + 4 = 10, and no plan pays less.

## Understand The Problem

- Only the k longest drives are paid, and which ones they are depends on the whole plan.
- With k = n this is the ordinary assignment.
- With k = 1 it is the smallest possible longest drive.

> **Note:** A sum of the k largest numbers cannot be written as one cost per pair, but a threshold can do it.

## Coming Up With The Solution

### Example 1: the trick on four numbers

Take drives 8, 5, 3, 1 with k = 2, whose top sum is 13. At limit 5 the value is 2 * 5 + 3 = 13. At limit 3 it is 6 + 5 + 2 = 13. At limit 8 it is 16 and at limit 0 it is 17. The smallest value is exactly the top sum.

**Why this example?** It shows that the minimum over limits equals the sum of the k largest.

### Brute force

Try every matching and add its k longest drives. Thirty drivers give far too many matchings.

### Optimal

For any set of numbers, the sum of the k largest is the smallest value over T of k * T plus the total of max(0, x - T). The minimum is reached at T equal to the k-th largest. Swap the two minimums, over plans and over T: for a fixed T, the best plan is an ordinary assignment with costs max(0, t - T). Only T = 0 and the values in the table are needed.

## Writing The Solution

Read the input, call `leastOvertime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:overtime-for-the-longest-picku-run]]

The time complexity is O(V · n³), V the number of different times and the extra space is O(n²).

Common mistake: taking the plan of smallest total, or fixing the smallest longest drive first.

**A sum of the k largest becomes a threshold plus an ordinary assignment.**
