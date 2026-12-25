## Problem

**Add the squared area of the parallelogram of every pair of cables, modulo 10^9 + 7.**

```text
Input   Output
4       7
1 0 0
0 1 0
0 0 1
1 1 0
```

Three unit cables on the axes make three sheets of area 1. Each of them with (1,1,0) gives 1, 1 and 2, so the total is 7.

## Understand The Problem

- Pairs are unordered, and equal cables give area 0.
- The answer is taken modulo 10^9 + 7.
- A total like Sxx reaches 4·10^12, so a product of two totals does not fit 64 bits.

> **Note:** In C++ and Java reduce each total first, and fix a negative remainder. In JavaScript multiply as BigInt.

## Coming Up With The Solution

### Example 1: two flat cables

Take (2,0,0), (1,1,0) and (0,3,0). Sxx = 5, Syy = 10, Sxy = 1, and z totals are 0. So the total is 5·10 − 1 = 49. By pairs: 4 + 36 + 9 = 49.

**Why this example?** One plane keeps the arithmetic short and shows that the formula matches the pairs.

### Brute force

Compute the cross product of every pair. For 40000 cables that is 800 million pairs.

### Optimal

The z part of a × b is x_a·y_b − y_a·x_b. Its square is x_a²y_b² + y_a²x_b² − 2·(x_a y_a)(x_b y_b). Sum over all ordered pairs: the first two give Sxx·Syy each and the last gives −2·Sxy². A pair with a = b adds zero, and every pair was counted twice, so the sum over i < j is Sxx·Syy − Sxy². The same holds for the x and y parts of the cross product with the planes y-z and z-x. Six totals, one pass.

## Writing The Solution

Read the input, call `sheetTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-sheets-between-hospital-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: multiplying two totals in 64 bits before reducing them.

**Square, expand, and pairs become products of totals.**
