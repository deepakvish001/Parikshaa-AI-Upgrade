## Problem

**Add the chairs of rows that grow by the same step, for many halls.**

```text
Input    Output
4        52
10 2 4   15
5 0 3    15
1 1 5    7
7 3 1
```

In the first hall the rows are 10, 12, 14 and 16. The pairs 10 + 16 and 12 + 14 both make 26, so the total is 52.

## Understand The Problem

- `a` is the size of the first row and `d` is the step between neighbouring rows.
- `n` is the number of rows. The last row has `a + (n - 1) * d` chairs.
- Every hall is a separate question.

> **Note:** The step `d` can be 0. Then all rows are equal and the total is `a * n`.

## Coming Up With The Solution

### Example 1: five rows that grow by 3

Take a = 2, d = 3, n = 5. The rows are 2, 5, 8, 11, 14. Written backwards they are 14, 11, 8, 5, 2. Each column adds to 16. Five columns give 80, which counts every chair twice, so the total is 40.

**Why this example?** The number of rows is odd, so the middle row has no partner. The two-copies trick still works, because the middle row meets itself.

### Brute force

Add the rows one by one. With 10^4 halls of 10^6 rows that is 10^10 additions, far too slow.

### Optimal

Write the sum forwards and backwards. Every column is first row plus last row, `2a + (n - 1)d`. There are `n` columns and they hold the hall twice. So the total is `n * (2a + (n - 1)d) / 2`. The product is always even, so the division is exact.

## Writing The Solution

Read the input, call `totalChairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-assembly-hall-chairs-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: using 32-bit numbers. The largest total is about 5 * 10^17, so `long long` or `long` is needed, and `BigInt` in JavaScript.

**For equal steps, the total is the number of terms times the average of the first and the last.**
